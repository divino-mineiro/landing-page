// Recebe o formulário de contato da landing e envia por e-mail pelo Resend.
// Roda ao lado do Caddy, só em 127.0.0.1: o Caddy repassa POST /api/contato para cá.
// Sem dependências: só o Node.
//
// Variáveis (no serviço da landing no Railway):
//   RESEND_API_KEY  chave do Resend (obrigatória para enviar)
//   CONTACT_TO        quem recebe o que não tem destino próprio (padrão: contato@divinoerp.com.br)
//   CONTACT_TO_VENDAS quem recebe demonstração, planos e o formulário das páginas de venda (/pro).
//                     Sem ela, vai para CONTACT_TO. Pode ter mais de um, separados por vírgula.
//   CONTACT_TO_SUGESTOES quem recebe o formulário de /sugestoes (padrão: sugestoes@divinoerp.com.br)
//   CONTACT_FROM    remetente num domínio verificado no Resend (padrão: ERP Divino <site@divinoerp.com.br>)
import { createServer } from 'node:http'

const PORT = Number(process.env.CONTACT_PORT || 3001)
const KEY = (process.env.RESEND_API_KEY || '').trim()
const lista = (v) => String(v || '').split(',').map((e) => e.trim()).filter(Boolean)
const TO = lista(process.env.CONTACT_TO).length ? lista(process.env.CONTACT_TO) : ['contato@divinoerp.com.br']
const TO_VENDAS = lista(process.env.CONTACT_TO_VENDAS).length ? lista(process.env.CONTACT_TO_VENDAS) : TO
const TO_SUGESTOES = lista(process.env.CONTACT_TO_SUGESTOES).length ? lista(process.env.CONTACT_TO_SUGESTOES) : ['sugestoes@divinoerp.com.br']
const FROM = (process.env.CONTACT_FROM || 'ERP Divino <site@divinoerp.com.br>').trim()

const LIMITE_IP = 5 // envios por IP a cada hora
const LIMITE_GERAL = 60 // envios no total a cada hora (trava contra abuso)
const HORA = 60 * 60 * 1000
const porIp = new Map()
let geral = []
// Sugestões: até 5 por IP a cada 15 minutos (como no sistema).
export const LIMITE_SUGESTAO = 5
const JANELA_SUGESTAO = 15 * 60 * 1000
const sugestoesPorIp = new Map()

export const ASSUNTOS_SUGESTAO = new Set(['Nova função', 'Melhoria em uma tela', 'Problema ou erro', 'Planos e pagamento', 'Outro assunto'])

/** Devolve 0 se pode mandar, ou quantos minutos faltam para liberar. */
export function minutosParaSugerir(ip, agora = Date.now()) {
  const lista = (sugestoesPorIp.get(ip) || []).filter((t) => agora - t < JANELA_SUGESTAO)
  if (lista.length >= LIMITE_SUGESTAO) { sugestoesPorIp.set(ip, lista); return Math.max(1, Math.ceil((lista[0] + JANELA_SUGESTAO - agora) / 60000)) }
  lista.push(agora)
  sugestoesPorIp.set(ip, lista)
  if (sugestoesPorIp.size > 5000) sugestoesPorIp.clear()
  return 0
}

const ASSUNTOS = new Set([
  'Quero uma demonstração',
  'Plano Básico',
  'Plano Profissional',
  'Plano Max',
  'Plano Customer (personalizado)',
  'Outro assunto',
])

const VENDAS = new Set(['Quero uma demonstração', 'Plano Básico', 'Plano Profissional', 'Plano Max', 'Plano Customer (personalizado)'])

/** Para quem vai cada formulário: página de venda e assuntos comerciais → vendas; o resto → contato. */
export function destino(d) {
  return d.origem || VENDAS.has(d.assunto) ? TO_VENDAS : TO
}

const limpa = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max)
const umaLinha = (v, max) => limpa(v, max).replace(/[\r\n]+/g, ' ')
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const emailOk = (e) => /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(e) && e.length <= 160

function responde(res, status, corpo) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(corpo))
}

function ipDe(req) {
  // O Railway põe o IP do visitante no início do X-Forwarded-For; o Caddy acrescenta depois.
  const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xff || req.socket.remoteAddress || '?'
}

function dentroDoLimite(ip) {
  const agora = Date.now()
  geral = geral.filter((t) => agora - t < HORA)
  const lista = (porIp.get(ip) || []).filter((t) => agora - t < HORA)
  if (lista.length >= LIMITE_IP || geral.length >= LIMITE_GERAL) return false
  lista.push(agora)
  porIp.set(ip, lista)
  geral.push(agora)
  if (porIp.size > 5000) porIp.clear()
  return true
}

function lerCorpo(req) {
  return new Promise((ok, falha) => {
    let tamanho = 0
    const partes = []
    req.on('data', (c) => {
      tamanho += c.length
      if (tamanho > 16 * 1024) { falha(new Error('grande')); req.destroy() } else partes.push(c)
    })
    req.on('end', () => ok(Buffer.concat(partes).toString('utf8')))
    req.on('error', falha)
  })
}

async function envia(d) {
  const linhas = [
    ['Nome', d.nome],
    ['E-mail', d.email],
    ['WhatsApp', d.telefone || '—'],
    ['Empresa', d.empresa || '—'],
    ['Tipo de negócio', d.ramo || '—'],
    ...(d.funcionarios ? [['Funcionários', d.funcionarios]] : []),
    ['Assunto', d.assunto],
    ...(d.origem ? [['Página', d.origem]] : []),
  ]
  const texto = linhas.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMensagem:\n${d.mensagem || '—'}\n`
  const html = `<h2 style="font-family:sans-serif">Novo contato pelo site</h2><table style="font-family:sans-serif;font-size:14px">${linhas
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#667"><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join('')}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap"><b>Mensagem:</b><br>${esc(d.mensagem || '—')}</p>`
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: destino(d),
      reply_to: d.email,
      subject: `[${d.origem ? `Venda ${d.origem}` : 'Site'}] ${d.assunto} — ${d.nome}${d.empresa ? ` (${d.empresa})` : ''}`,
      text: texto,
      html,
    }),
    signal: AbortSignal.timeout(10000),
  })
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`)
}

async function enviaSugestao(d) {
  const texto = `Nome: ${d.nome || '—'}\nE-mail: ${d.email || '—'}\nEmpresa: ${d.empresa || '—'}\nAssunto: ${d.assunto}\n\nSugestão:\n${d.mensagem}\n`
  const html = `<h2 style="font-family:sans-serif">Nova sugestão pelo site</h2><table style="font-family:sans-serif;font-size:14px">${[['Nome', d.nome || '—'], ['E-mail', d.email || '—'], ['Empresa', d.empresa || '—'], ['Assunto', d.assunto]]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#667"><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap"><b>Sugestão:</b><br>${esc(d.mensagem)}</p>`
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: TO_SUGESTOES, ...(d.email ? { reply_to: d.email } : {}), subject: `[Sugestão do site] ${d.assunto}${d.nome ? ` — ${d.nome}` : ''}`, text: texto, html }),
    signal: AbortSignal.timeout(10000),
  })
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`)
}

async function sugestao(req, res) {
  let d
  try { d = JSON.parse(await lerCorpo(req)) } catch { return responde(res, 400, { ok: false, erro: 'Não foi possível ler o formulário.' }) }
  if (limpa(d.site, 200)) return responde(res, 200, { ok: true })
  const dados = {
    nome: umaLinha(d.nome, 100),
    email: umaLinha(d.email, 160).toLowerCase(),
    empresa: umaLinha(d.empresa, 120),
    assunto: ASSUNTOS_SUGESTAO.has(umaLinha(d.assunto, 60)) ? umaLinha(d.assunto, 60) : 'Outro assunto',
    mensagem: limpa(d.mensagem, 4000),
  }
  if (dados.mensagem.length < 10) return responde(res, 422, { ok: false, erro: 'Conte um pouco mais da sua sugestão (pelo menos 10 letras).' })
  if (dados.email && !emailOk(dados.email)) return responde(res, 422, { ok: false, erro: 'Confira o seu e-mail.' })
  if (!KEY) return responde(res, 503, { ok: false, erro: 'O envio pelo site ainda não está ativo.' })
  const faltam = minutosParaSugerir(ipDe(req))
  if (faltam) return responde(res, 429, { ok: false, limite: true, erro: `Sua sugestão não foi enviada: você já mandou ${LIMITE_SUGESTAO} sugestões nos últimos 15 minutos. Tente de novo em ${faltam} ${faltam === 1 ? 'minuto' : 'minutos'}.` })
  try {
    await enviaSugestao(dados)
    return responde(res, 200, { ok: true })
  } catch (e) {
    console.error('[sugestao]', e.message)
    return responde(res, 502, { ok: false, erro: 'Não conseguimos enviar agora.' })
  }
}

if (process.env.CONTACT_NO_LISTEN !== '1') createServer(async (req, res) => {
  if (req.url === '/api/sugestao') {
    if (req.method !== 'POST') return responde(res, 405, { ok: false })
    if (!String(req.headers['content-type'] || '').includes('application/json')) return responde(res, 415, { ok: false })
    return sugestao(req, res)
  }
  if (req.url !== '/api/contato') return responde(res, 404, { ok: false })
  if (req.method !== 'POST') return responde(res, 405, { ok: false })
  if (!String(req.headers['content-type'] || '').includes('application/json')) return responde(res, 415, { ok: false })
  let d
  try {
    d = JSON.parse(await lerCorpo(req))
  } catch {
    return responde(res, 400, { ok: false, erro: 'Não foi possível ler o formulário.' })
  }
  // Campo escondido: só robôs preenchem. Finge que deu certo.
  if (limpa(d.site, 200)) return responde(res, 200, { ok: true })

  const dados = {
    nome: umaLinha(d.nome, 100),
    email: umaLinha(d.email, 160).toLowerCase(),
    telefone: umaLinha(d.telefone, 30),
    empresa: umaLinha(d.empresa, 120),
    ramo: umaLinha(d.ramo, 60),
    funcionarios: umaLinha(d.funcionarios, 30),
    assunto: ASSUNTOS.has(umaLinha(d.assunto, 60)) ? umaLinha(d.assunto, 60) : 'Outro assunto',
    mensagem: limpa(d.mensagem, 3000),
    origem: umaLinha(d.origem, 60).replace(/[^\w/ .-]/g, ''),
  }
  if (dados.nome.length < 2) return responde(res, 422, { ok: false, erro: 'Preencha o seu nome.' })
  if (!emailOk(dados.email)) return responde(res, 422, { ok: false, erro: 'Confira o seu e-mail.' })
  if (!KEY) return responde(res, 503, { ok: false, erro: 'O envio pelo site ainda não está ativo.' })
  if (!dentroDoLimite(ipDe(req))) return responde(res, 429, { ok: false, erro: 'Muitos envios seguidos. Tente de novo mais tarde.' })

  try {
    await envia(dados)
    return responde(res, 200, { ok: true })
  } catch (e) {
    console.error('[contato]', e.message)
    return responde(res, 502, { ok: false, erro: 'Não conseguimos enviar agora.' })
  }
}).listen(PORT, '127.0.0.1', () => console.log(`[contato] ouvindo em 127.0.0.1:${PORT}${KEY ? '' : ' (sem RESEND_API_KEY: envio desligado)'}`))
