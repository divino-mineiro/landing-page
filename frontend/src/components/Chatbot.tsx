import { ArrowRight, Maximize2, Minimize2, Send, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { brand, faq, planos } from '../content'

/**
 * Assistente do site: responde dúvidas do sistema, dos planos e do ponto com respostas prontas,
 * tiradas do próprio conteúdo da landing (content.ts). Não é inteligência artificial e não inventa:
 * quando não sabe, passa para a equipe.
 */

type Link = { rotulo: string; href: string }
type Msg = { de: 'bot' | 'eu'; texto: string; links?: Link[]; sugestoes?: string[] }
/** chaves: palavras que puxam a resposta (sem acento, minúsculas; o começo da palavra basta).
 *  frases: expressões que, se aparecerem, decidem a resposta (valem mais que as chaves). */
type Resposta = { titulo: string; chaves: string[]; frases?: RegExp[]; texto: string; links?: Link[] }

const precos = planos
  .map((p) => (p.preco ? `${p.nome}: R$ ${p.preco}/mês${p.promo ? ` (1º mês R$ ${p.promo})` : ''}, ${p.usuarios.toLowerCase()}` : `${p.nome}: ${p.descricao.toLowerCase()}`))
  .join('\n')
const extras = planos.filter((p) => p.extra).map((p) => `${p.nome}: ${p.usuarios.toLowerCase()}; ${p.extra!.toLowerCase()}`).join('\n')
const anual = planos.filter((p) => p.preco).map((p) => `${p.nome}: R$ ${(Number(p.preco) * 10).toLocaleString('pt-BR')}/ano`).join('\n')

const TERMOS = '/docs/termos-de-uso.pdf'
const PRIVACIDADE = '/docs/politica-de-privacidade.pdf'
// "o que é", "oq é", "que seria", "o que vocês fazem"... seguido do nome do sistema.
const O_QUE_E = /\b(o ?que|oq|q|que) (e|eh|seria|sao)\b|\b(quem sao|o que voces|conhec|me explica|me fala|fala sobre|sobre o)\b/

const faqChaves: Record<string, string[]> = {
  'Preciso instalar alguma coisa?': ['instal', 'baixar', 'download', 'aplicativo', 'app', 'celular', 'computador', 'navegador', 'android', 'iphone', 'ios', 'windows', 'notebook', 'online', 'nuvem', 'internet'],
  'O ponto substitui o relógio de ponto homologado?': ['homolog', 'relogio', 'portaria', '671', 'rep', 'mte', 'legal', 'fiscaliz'],
  'O reconhecimento facial é seguro?': ['seguro', 'fraude', 'enganar', 'foto', 'biometr', 'consentiment'],
  'O sistema emite nota fiscal?': ['nota', 'nfe', 'nfce', 'fiscal', 'emit', 'cupom', 'sefaz'],
  'Tem fidelidade?': ['fidelidade', 'cancel', 'multa', 'contrato', 'sair', 'desistir', 'exportar'],
}

const faqFrases: Record<string, RegExp[]> = {
  'Preciso instalar alguma coisa?': [/\b(funciona|roda|abre|uso|usar|da pra usar) (no|na|em|pelo|pela) (celular|tablet|computador|notebook|pc|iphone|android|mac|navegador)|\b(tem|existe) (app|aplicativo)/],
}

const respostas: Resposta[] = [
  {
    titulo: 'O que é o ERP Divino?',
    chaves: ['sobre', 'apresent'],
    frases: [O_QUE_E, /^(o )?(erp )?divino( erp)?$|^erp$/],
    texto: 'O ERP Divino é um sistema de gestão na nuvem para empresas com equipe. Ele faz o papel de um gerente que nunca tira folga: passa as tarefas para a equipe e confere com foto, controla o ponto pelo rosto, organiza compras, fornecedores, boletos e PIX, vigia os preços pelas notas e mostra o resultado do mês.\nNasceu dentro de um restaurante em operação e serve para qualquer negócio que tem gente trabalhando junto. Funciona no navegador do celular, do tablet e do computador, sem instalar nada.',
    links: [{ rotulo: 'Ver as telas', href: '/demonstracao' }, { rotulo: 'Ver os planos', href: '#planos' }],
  },
  {
    titulo: 'O que o sistema faz?',
    chaves: ['faz', 'funciona', 'recurso', 'funcoes', 'funcionalidade', 'sistema', 'serve', 'modulo', 'tela', 'ferramenta', 'oferece', 'tarefa', 'estoque', 'cmv', 'boleto', 'pix', 'dre', 'financeiro', 'motoboy', 'diarista', 'compra', 'fornecedor'],
    texto: 'Ele faz o trabalho repetitivo da gerência:\n• Controla o ponto pelo rosto no tablet da entrada\n• Cobra a rotina com tarefas, foto obrigatória e ranking\n• Vigia os preços pela foto da nota fiscal\n• Cuida das contas: boleto pela câmera, PIX com QR Code e DRE\n• Fecha a semana de motoboys e diaristas',
    links: [{ rotulo: 'Ver todas as telas', href: '/demonstracao' }],
  },
  {
    titulo: 'Para quem é o sistema?',
    chaves: ['restaurante', 'bar', 'lanchonete', 'padaria', 'delivery', 'pizzaria', 'hamburgueria', 'cafeteria', 'comercio', 'loja', 'varejo', 'mercado', 'atacado', 'oficina', 'clinica', 'salao', 'barbearia', 'academia', 'escritorio', 'negocio', 'ramo', 'segmento', 'tipo', 'empresa', 'pequen', 'serve'],
    frases: [/\b(para|pra) quem\b|\bserve (para|pra) (meu|minha|o meu|a minha)\b|\b(funciona|serve) (para|pra) (restaurante|bar|lanchonete|padaria|loja|mercado|comercio|clinica|salao|academia|oficina|escritorio|delivery|empresa)/],
    texto: 'Para qualquer empresa com equipe. Ele nasceu dentro de um restaurante, então atende muito bem restaurantes, bares, lanchonetes, padarias e delivery, mas também comércio e varejo, mercados, oficinas, clínicas, salões, academias e escritórios.\nVocê escolhe o plano com as funções que fazem sentido para o seu negócio.',
    links: [{ rotulo: 'Ver os planos', href: '#planos' }],
  },
  {
    titulo: 'Quanto custa?',
    chaves: ['custa', 'preco', 'valor', 'plano', 'mensalidade', 'pagar', 'quanto', 'promocao', 'barato', 'caro', 'basico', 'profissional', 'max', 'customer', 'tabela'],
    texto: `Os planos são mensais, sem fidelidade:\n${precos}\nNo plano anual você paga 10 mensalidades e usa 12 meses.`,
    links: [{ rotulo: 'Comparar os planos', href: '#planos' }, { rotulo: 'Contratar agora', href: '/contratar' }, { rotulo: 'Montar o meu plano', href: '/montar-plano' }],
  },
  {
    titulo: 'Tem plano anual?',
    chaves: ['anual', 'ano', 'anuidade', 'desconto', '12 meses', 'doze'],
    texto: `Tem. No anual você paga 10 mensalidades e usa 12 meses (2 meses grátis):\n${anual}\nO Customer é montado sob medida e não tem anual pronto.`,
    links: [{ rotulo: 'Ver o anual', href: '/contratar' }],
  },
  {
    titulo: 'Tem teste grátis?',
    chaves: ['teste', 'gratis', 'gratuito', 'testar', 'experimentar', 'trial', 'degustacao', 'free'],
    texto: 'Tem. O plano Max tem 7 dias grátis: você cadastra a empresa e um cartão, usa tudo por 7 dias e a primeira mensalidade só é cobrada no 8º dia. Se não quiser continuar, é só cancelar antes.\nO Profissional tem o 1º mês por R$ 47.',
    links: [{ rotulo: 'Testar o Max 7 dias grátis', href: '/max/teste' }],
  },
  {
    titulo: 'Como eu contrato?',
    chaves: ['contrat', 'assinar', 'assinatura', 'comprar', 'adquirir', 'comecar', 'cadastr', 'criar', 'conta', 'acesso', 'entrar', 'login'],
    frases: [/\bcomo (eu )?(faco|faz|contrat|assin|compr|comec)/],
    texto: 'É tudo pelo site:\n1. Escolha o plano em Contratar (mensal ou anual)\n2. Pague com cartão de crédito ou PIX\n3. Você recebe um e-mail para criar o seu acesso e já pode começar\nSe já tem conta, entre pelo admin.divinoerp.com.br.',
    links: [{ rotulo: 'Contratar agora', href: '/contratar' }, { rotulo: 'Entrar no sistema', href: 'https://admin.divinoerp.com.br/login' }],
  },
  {
    titulo: 'Quais as formas de pagamento?',
    chaves: ['pagamento', 'pagar', 'pago', 'pague', 'cartao', 'credito', 'forma', 'parcel', 'debito'],
    frases: [/\b(forma|formas|meio|meios) de pagamento\b|\bcomo (eu )?pago\b|\b(aceita|aceitam|pago|pagar|pagamento|pagar com|da pra pagar)\b.*\b(pix|boleto|cartao|credito)\b/],
    texto: 'Você pode pagar com cartão de crédito ou PIX, no plano mensal ou no anual. O pagamento é processado pelo Asaas e os dados do cartão não ficam guardados com a gente.',
    links: [{ rotulo: 'Contratar agora', href: '/contratar' }],
  },
  {
    titulo: 'Como funciona o ponto?',
    chaves: ['ponto', 'facial', 'rosto', 'batida', 'bater', 'jornada', 'tablet', 'atraso', 'falta', 'hora', 'banco de horas', 'escala', 'folga', 'funcionario'],
    texto: 'O funcionário bate o ponto pelo rosto no tablet da entrada. Faltas, atrasos e saldo são calculados sozinhos. O ponto entra a partir do plano Profissional (1 tablet); no Max, até 5 tablets.',
    links: [{ rotulo: 'Ver os planos', href: '#planos' }],
  },
  {
    titulo: 'Quantos usuários posso ter?',
    chaves: ['usuario', 'usuarios', 'pessoas', 'login', 'acessos', 'gente', 'extra', 'adicional', 'limite', 'quantos'],
    texto: `Cada plano já vem com usuários inclusos e você pode comprar mais dentro do sistema, na tela de Usuários:\n${extras}\nO Customer tem usuários sob medida.`,
    links: [{ rotulo: 'Comparar os planos', href: '#planos' }, { rotulo: 'Montar o meu plano', href: '/montar-plano' }],
  },
  {
    titulo: 'Posso mudar de plano depois?',
    chaves: ['mudar', 'trocar', 'upgrade', 'subir', 'aumentar', 'migrar', 'outro plano', 'diminuir', 'downgrade'],
    texto: 'Pode. Para subir de plano, é só pedir dentro do próprio sistema: o novo plano é cobrado no valor dele e as funções são liberadas assim que o pagamento confirma. Para descer de plano, fale com a equipe. Para ter só as funções que você usa, monte um plano Customer.',
    links: [{ rotulo: 'Montar o meu plano', href: '/montar-plano' }, { rotulo: 'Falar com a equipe', href: '#contato' }],
  },
  {
    titulo: 'Meus dados ficam seguros?',
    chaves: ['seguranca', 'seguro', 'dados', 'lgpd', 'privacidade', 'backup', 'vazar', 'vazamento', 'sigilo', 'protecao', 'hacker'],
    texto: 'Sim. Cada empresa só enxerga os próprios dados (a separação é feita no próprio banco de dados), as senhas são guardadas cifradas, tudo trafega por HTTPS e as ações importantes ficam registradas na auditoria. Seguimos a LGPD.',
    links: [{ rotulo: 'Política de privacidade', href: PRIVACIDADE }, { rotulo: 'Termos de uso', href: TERMOS }],
  },
  ...faq.map((f) => ({ titulo: f.q, chaves: faqChaves[f.q] ?? [], frases: faqFrases[f.q], texto: f.a })),
  {
    titulo: 'O assistente do sistema é inteligência artificial?',
    chaves: ['inteligencia', 'artificial', 'ia', 'assistente', 'robo', 'chatbot', 'gpt', 'chatgpt'],
    texto: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você pode ver e leva até a página certa.',
  },
  {
    titulo: 'Quero falar com a equipe',
    chaves: ['falar', 'equipe', 'humano', 'atendente', 'atendimento', 'contato', 'whatsapp', 'zap', 'email', 'telefone', 'ligar', 'demonstracao', 'demo', 'vendedor', 'comercial', 'suporte', 'ajuda', 'reuniao'],
    texto: 'Claro! Mande sua mensagem pelo formulário que a equipe responde no seu e-mail.',
    links: [
      { rotulo: 'Ir para o formulário', href: '#contato' },
      ...(brand.whatsapp ? [{ rotulo: 'Chamar no WhatsApp', href: `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do ERP Divino.')}` }] : []),
    ],
  },
]

// Conversa social: responde sem procurar assunto.
const SAUDACAO = /^(oi+|ola|opa|eai|e ai|bom dia|boa tarde|boa noite|hey|hello|salve|tudo bem|td bem)\b/
const AGRADECE = /^(muito )?(obrigad|valeu|vlw|brigad|show|perfeito|otimo|entendi|beleza|blz|ok|certo)/

const SUGESTOES = ['O que é o ERP Divino?', 'O que o sistema faz?', 'Quanto custa?', 'Tem teste grátis?', 'Como funciona o ponto?', 'Quero falar com a equipe']
const BOAS_VINDAS: Msg = { de: 'bot', texto: 'Oi! Eu sou o assistente do ERP Divino. Posso tirar dúvidas sobre o sistema, os planos, o ponto e a contratação. Escolha um assunto ou escreva sua pergunta.' }

export const normal = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
const PARADAS = new Set(['erp', 'divino', 'o', 'a', 'os', 'as', 'de', 'do', 'da', 'dos', 'das', 'e', 'eh', 'um', 'uma', 'que', 'q', 'oq', 'oque', 'com', 'para', 'pra', 'no', 'na', 'nos', 'em', 'se', 'eu', 'me', 'meu', 'minha', 'tem', 'como', 'qual', 'quais', 'voces', 'vcs', 'vc', 'voce', 'ele', 'ela', 'isso', 'esse', 'essa', 'ou', 'por', 'mais', 'sobre', 'ai', 'la', 'aqui', 'ja', 'so', 'tambem', 'tb', 'favor', 'pf', 'pfv', 'gostaria', 'queria', 'quero', 'saber', 'pode', 'posso', 'seria', 'ser', 'e', 'nao', 'sim'])

/** Diferença de letras entre duas palavras, até 2 (para aceitar erro de digitação). */
function distancia(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return d[a.length][b.length]
}
const singular = (p: string) => (p.length > 4 && p.endsWith('s') ? p.slice(0, -1) : p)
/** A palavra digitada bate com a chave? Começo igual, plural ou um erro de digitação em palavras longas. */
function bate(p: string, c: string): boolean {
  if (c.includes(' ')) return false
  const s = singular(p)
  if (s.startsWith(c) || (c.length > 3 && c.startsWith(s) && s.length >= 3)) return true
  return s.length >= 5 && c.length >= 5 && distancia(s, c.slice(0, s.length + 1)) <= 1
}

/** Nota de cada resposta para a pergunta: frases decidem, chaves valem mais que o título e o texto. */
function notas(pergunta: string): { r: Resposta; n: number }[] {
  const frase = normal(pergunta)
  const palavras = frase.split(' ').filter((p) => p.length > 1 && !PARADAS.has(p))
  return respostas.map((r) => {
    let n = 0
    if (r.frases?.some((f) => f.test(frase))) n += 6
    for (const c of r.chaves) if (c.includes(' ') && frase.includes(c)) n += 3
    const titulo = normal(r.titulo).split(' ')
    for (const p of palavras) {
      if (r.chaves.some((c) => bate(p, c))) n += 3
      else if (titulo.some((t) => t.length > 2 && bate(p, t))) n += 2
      else if (p.length > 3 && normal(r.texto).includes(singular(p))) n += 1
    }
    // "erp" e "divino" sozinhos só contam para "O que é": não puxam outras respostas.
    return { r, n }
  }).sort((a, b) => b.n - a.n)
}

/** Escolhe a resposta com mais pontos (mínimo 2). */
export function responder(pergunta: string): Resposta | null {
  const [melhor] = notas(pergunta)
  return melhor && melhor.n >= 2 ? melhor.r : null
}

/** Quando não acha resposta: até 3 assuntos parecidos para a pessoa escolher. */
export function parecidas(pergunta: string): string[] {
  const lista = notas(pergunta).filter((x) => x.n > 0).slice(0, 3).map((x) => x.r.titulo)
  return lista.length ? lista : ['O que é o ERP Divino?', 'Quanto custa?', 'Quero falar com a equipe']
}

/** Resposta completa para a mensagem, incluindo conversa social e o "não sei". */
export function conversar(pergunta: string): Msg {
  const q = normal(pergunta)
  // "Oi", "bom dia", "obrigado": só quando a mensagem é só isso; "oi, quanto custa?" vai para a resposta.
  const resto = q.replace(SAUDACAO, '').replace(AGRADECE, '').replace(/\b(tudo bem|td bem|tudo bom|claude|assistente|pessoal)\b/g, '').trim()
  const social = (SAUDACAO.test(q) || AGRADECE.test(q)) && resto.split(' ').filter(Boolean).length <= 1
  const r = respostas.find((x) => x.titulo === pergunta.trim()) ?? (social ? null : responder(pergunta))
  if (r) return { de: 'bot', texto: r.texto, links: r.links }
  if (SAUDACAO.test(q)) return { de: 'bot', texto: 'Oi! Como posso ajudar? Você pode perguntar sobre o sistema, os planos, o ponto ou a contratação.', sugestoes: SUGESTOES.slice(0, 4) }
  if (AGRADECE.test(q)) return { de: 'bot', texto: 'Por nada! Se surgir outra dúvida, é só perguntar.' }
  return {
    de: 'bot',
    texto: 'Não entendi bem essa. Seria sobre um destes assuntos? Se não for, mande pelo formulário que a equipe responde no seu e-mail.',
    sugestoes: parecidas(pergunta),
    links: [{ rotulo: 'Ir para o formulário', href: '#contato' }],
  }
}

const EVENTO = 'divino:abrir-chat'
/** Abre o assistente de qualquer lugar da página (menu, botões). */
export function abrirChat() { window.dispatchEvent(new Event(EVENTO)) }

export function Chatbot() {
  const [aberto, setAberto] = useState(false)
  const [grande, setGrande] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([BOAS_VINDAS])
  const [texto, setTexto] = useState('')
  const [digitando, setDigitando] = useState(false)
  const [balao, setBalao] = useState(false)
  const lista = useRef<HTMLDivElement>(null)
  const campo = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const abrir = () => { setAberto(true); setBalao(false) }
    window.addEventListener(EVENTO, abrir)
    // Balão de boas-vindas uma vez por visita, sem abrir a conversa sozinho.
    let t: number | undefined
    try { if (!sessionStorage.getItem('chat-balao')) t = window.setTimeout(() => { setBalao(true); sessionStorage.setItem('chat-balao', '1') }, 6000) } catch { /* sem armazenamento */ }
    return () => { window.removeEventListener(EVENTO, abrir); window.clearTimeout(t) }
  }, [])

  useEffect(() => { lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: 'smooth' }) }, [msgs, digitando])
  useEffect(() => { if (aberto) window.setTimeout(() => campo.current?.focus(), 250) }, [aberto])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; setGrande((g) => { if (!g) setAberto(false); return false }) }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  function perguntar(p: string) {
    const q = p.trim()
    if (!q || digitando) return
    setMsgs((m) => [...m, { de: 'eu', texto: q }])
    setTexto('')
    setDigitando(true)
    window.setTimeout(() => {
      setMsgs((m) => [...m, conversar(q)])
      setDigitando(false)
    }, 650)
  }

  function enviar(e: FormEvent) { e.preventDefault(); perguntar(texto) }

  return (
    <>
      <div className={`chat-fundo ${aberto && grande ? 'aberto' : ''}`} aria-hidden onClick={() => setGrande(false)} />
      <div
        role="dialog" aria-modal={grande || undefined} aria-label="Assistente do ERP Divino" aria-hidden={!aberto}
        className={`chat-janela ${grande ? 'grande' : ''} flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(6,20,40,.55)] ring-1 ring-ink-900/10 ${aberto ? 'aberta' : 'pointer-events-none'}`}
      >
        <div className="flex items-center gap-3 bg-[linear-gradient(120deg,#0b2240,#13396d)] px-4 py-3.5 text-white">
          <span className="relative">
            <img src="/divino-assistente-laranja.png" alt="" width="40" height="40" className="size-10 rounded-full bg-white object-contain p-0.5" />
            <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b2240]" />
          </span>
          <div className="flex-1"><p className="font-bold leading-tight">Converse agora</p><p className="text-xs text-white/70">Assistente do ERP Divino</p></div>
          <button type="button" onClick={() => setGrande((v) => !v)} className="hidden size-9 place-items-center rounded-full hover:bg-white/10 sm:grid" aria-label={grande ? 'Diminuir' : 'Tela cheia'} title={grande ? 'Diminuir' : 'Tela cheia'}>{grande ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}</button>
          <button type="button" onClick={() => setAberto(false)} className="grid size-9 place-items-center rounded-full hover:bg-white/10" aria-label="Fechar"><X className="size-5" /></button>
        </div>

        <div ref={lista} className="flex-1 space-y-3 overflow-y-auto bg-[#f6f8fb] px-4 py-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.de === 'eu' ? 'justify-end' : 'items-end gap-2'}`}>
              {m.de === 'bot' && <img src="/divino-assistente-laranja.png" alt="" width="28" height="28" className="size-7 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-ink-900/10" />}
              <div className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed whitespace-pre-line ${m.de === 'eu' ? 'rounded-br-md bg-gold-500 text-white' : 'rounded-bl-md bg-white text-ink-900 shadow-[0_4px_14px_-8px_rgba(14,31,58,.35)]'}`}>
                {m.texto}
                {m.sugestoes && m.sugestoes.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.sugestoes.map((t) => (
                      <button key={t} type="button" onClick={() => perguntar(t)} className="rounded-full border border-ink-900/15 bg-white px-3 py-1 text-[13px] font-semibold text-ink-800 hover:border-gold-500 hover:text-gold-600">{t}</button>
                    ))}
                  </div>
                )}
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) => (
                      <a key={l.href} href={l.href} onClick={() => { if (l.href.startsWith('#')) setAberto(false) }} target={l.href.startsWith('http') || l.href.endsWith('.pdf') ? '_blank' : undefined} rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-[13px] font-bold text-gold-600 ring-1 ring-orange-200 hover:bg-orange-100">
                        {l.rotulo}<ArrowRight className="size-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {digitando && (
            <div className="flex items-end gap-2" aria-live="polite">
              <img src="/divino-assistente-laranja.png" alt="" width="28" height="28" className="size-7 rounded-full bg-white object-contain p-0.5 ring-1 ring-ink-900/10" />
              <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-[0_4px_14px_-8px_rgba(14,31,58,.35)]">
                {[0, 1, 2].map((d) => <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: `${d * 0.15}s` }} />)}
              </div>
            </div>
          )}
          {msgs.length === 1 && !digitando && (
            <div className="flex flex-wrap gap-2 pl-9">
              {SUGESTOES.map((s) => (
                <button key={s} type="button" onClick={() => perguntar(s)} className="rounded-full border border-ink-900/15 bg-white px-3 py-1.5 text-[13px] font-semibold text-ink-800 transition-colors hover:border-gold-500 hover:text-gold-600">{s}</button>
              ))}
            </div>
          )}
        </div>

        {msgs.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-t border-ink-900/5 bg-white px-3 pt-2 [scrollbar-width:none]">
            {SUGESTOES.map((s) => (
              <button key={s} type="button" onClick={() => perguntar(s)} className="shrink-0 rounded-full border border-ink-900/10 px-3 py-1 text-[12px] font-semibold text-ink-700 hover:border-gold-500 hover:text-gold-600">{s}</button>
            ))}
          </div>
        )}
        <form onSubmit={enviar} className="flex items-center gap-2 bg-white p-3">
          <input ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={300} placeholder="Escreva sua dúvida"
            className="h-11 flex-1 rounded-full border border-ink-900/15 bg-[#f6f8fb] px-4 text-[14px] text-ink-900 outline-none transition-[border-color,box-shadow] placeholder:text-ink-500 focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20" />
          <button type="submit" disabled={!texto.trim() || digitando} className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-500 text-white transition-opacity disabled:opacity-40" aria-label="Enviar"><Send className="size-4" /></button>
        </form>
      </div>

      {balao && !aberto && (
        <div className="chat-balao fixed right-5 z-[64] w-60 rounded-2xl bg-white p-3.5 pr-8 text-[14px] text-ink-900 shadow-[0_18px_45px_-15px_rgba(14,31,58,.5)] ring-1 ring-ink-900/10 rise">
          <button type="button" onClick={() => setBalao(false)} className="absolute top-2 right-2 text-ink-500 hover:text-ink-900" aria-label="Fechar aviso"><X className="size-4" /></button>
          <button type="button" className="text-left" onClick={() => { setAberto(true); setBalao(false) }}>Ficou com dúvida? <b className="text-gold-600">Fale com o assistente.</b></button>
        </div>
      )}

      <button
        type="button" onClick={() => { setAberto((v) => !v); setBalao(false) }} aria-label={aberto ? 'Fechar o assistente' : 'Abrir o assistente'} aria-expanded={aberto}
        className={`chat-fab ${aberto && grande ? 'escondido' : ''} fixed right-4 bottom-[5.25rem] z-[66] grid size-16 place-items-center rounded-full bg-gold-500 text-white shadow-[0_16px_40px_-10px_rgba(218,97,22,.8)] transition-[transform,bottom] duration-300 hover:scale-105 sm:right-5 sm:bottom-5`}
      >
        {aberto ? <X className="size-7" /> : <img src="/divino-assistente-laranja.png" alt="" width="44" height="44" className="size-11 rounded-full bg-white object-contain p-0.5" />}
      </button>
    </>
  )
}
