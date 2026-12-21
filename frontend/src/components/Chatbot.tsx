import { ArrowRight, Maximize2, Minimize2, Send, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { brand, faq, planos } from '../content'

/**
 * Assistente do site: responde dúvidas do sistema, dos planos e do ponto com respostas prontas,
 * tiradas do próprio conteúdo da landing (content.ts). Não é inteligência artificial e não inventa:
 * quando não sabe, passa para a equipe.
 */

type Link = { rotulo: string; href: string }
type Msg = { de: 'bot' | 'eu'; texto: string; links?: Link[] }
type Resposta = { titulo: string; chaves: string[]; texto: string; links?: Link[] }

const precos = planos
  .map((p) => (p.preco ? `${p.nome}: R$ ${p.preco}/mês${p.promo ? ` (1º mês R$ ${p.promo})` : ''}, ${p.usuarios.toLowerCase()}` : `${p.nome}: ${p.descricao.toLowerCase()}`))
  .join('\n')

const respostas: Resposta[] = [
  {
    titulo: 'O que o sistema faz?',
    chaves: ['faz', 'funciona', 'recurso', 'funcoes', 'sistema', 'serve', 'modulo', 'tela'],
    texto: 'Ele faz o trabalho repetitivo da gerência:\n• Controla o ponto pelo rosto no tablet da entrada\n• Cobra a rotina com tarefas, foto obrigatória e ranking\n• Vigia os preços pela foto da nota fiscal\n• Cuida das contas: boleto pela câmera, PIX com QR Code e DRE\n• Fecha a semana de motoboys e diaristas',
    links: [{ rotulo: 'Ver todas as telas', href: '/demonstracao' }],
  },
  {
    titulo: 'Quanto custa?',
    chaves: ['custa', 'preco', 'valor', 'plano', 'planos', 'mensalidade', 'pagar', 'quanto', 'promocao', 'basico', 'profissional', 'max', 'customer'],
    texto: `Os planos são mensais:\n${precos}`,
    links: [{ rotulo: 'Comparar os planos', href: '#planos' }, { rotulo: 'Contratar agora', href: '/contratar' }],
  },
  {
    titulo: 'Como funciona o ponto?',
    chaves: ['ponto', 'facial', 'rosto', 'batida', 'jornada', 'tablet', 'atraso', 'falta'],
    texto: 'O funcionário bate o ponto pelo rosto no tablet da entrada. Faltas, atrasos e saldo são calculados sozinhos. O ponto entra a partir do plano Profissional (1 tablet); no Max, até 5 tablets.',
    links: [{ rotulo: 'Ver os planos', href: '#planos' }],
  },
  ...faq.map((f) => ({ titulo: f.q, chaves: [] as string[], texto: f.a })),
  {
    titulo: 'O assistente do sistema é inteligência artificial?',
    chaves: ['inteligencia', 'artificial', 'ia', 'assistente', 'robo', 'chatbot'],
    texto: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você pode ver e leva até a página certa.',
  },
  {
    titulo: 'Quero falar com a equipe',
    chaves: ['falar', 'equipe', 'humano', 'atendente', 'contato', 'whatsapp', 'email', 'demonstracao', 'demo', 'vendedor', 'suporte'],
    texto: 'Claro! Mande sua mensagem pelo formulário que a equipe responde no seu e-mail.',
    links: [
      { rotulo: 'Ir para o formulário', href: '#contato' },
      ...(brand.whatsapp ? [{ rotulo: 'Chamar no WhatsApp', href: `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do ERP Divino.')}` }] : []),
    ],
  },
]

const SUGESTOES = ['O que o sistema faz?', 'Quanto custa?', 'Como funciona o ponto?', 'Preciso instalar alguma coisa?', 'Quero falar com a equipe']
const BOAS_VINDAS: Msg = { de: 'bot', texto: 'Oi! Eu sou o assistente do ERP Divino. Posso tirar dúvidas sobre o sistema, os planos e o ponto. Escolha um assunto ou escreva sua pergunta.' }

const normal = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ')
const PARADAS = new Set(['o', 'a', 'os', 'as', 'de', 'do', 'da', 'e', 'um', 'uma', 'que', 'com', 'para', 'pra', 'no', 'na', 'em', 'se', 'eu', 'me', 'meu', 'minha', 'tem', 'como', 'qual', 'quais', 'voces', 'vcs', 'ele', 'ela', 'isso', 'esse', 'essa', 'ou', 'por', 'mais', 'sobre'])

/** Escolhe a resposta com mais palavras em comum (chaves valem mais que o texto da pergunta). */
export function responder(pergunta: string): Resposta | null {
  const palavras = normal(pergunta).split(/\s+/).filter((p) => p.length > 1 && !PARADAS.has(p))
  if (!palavras.length) return null
  let melhor: Resposta | null = null
  let nota = 0
  for (const r of respostas) {
    const titulo = normal(r.titulo).split(/\s+/)
    let n = 0
    for (const p of palavras) {
      if (r.chaves.some((c) => p.startsWith(c) || c.startsWith(p))) n += 3
      else if (titulo.some((t) => t.length > 2 && (t.startsWith(p) || p.startsWith(t)))) n += 2
      else if (p.length > 3 && normal(r.texto).includes(p)) n += 1
    }
    if (n > nota) { nota = n; melhor = r }
  }
  return nota >= 2 ? melhor : null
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
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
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
      const r = respostas.find((x) => x.titulo === q) ?? responder(q)
      setMsgs((m) => [...m, r
        ? { de: 'bot', texto: r.texto, links: r.links }
        : { de: 'bot', texto: 'Essa eu não tenho pronta. Mande sua pergunta pelo formulário que a nossa equipe responde no seu e-mail.', links: [{ rotulo: 'Ir para o formulário', href: '#contato' }] }])
      setDigitando(false)
    }, 650)
  }

  function enviar(e: FormEvent) { e.preventDefault(); perguntar(texto) }

  return (
    <>
      <div
        role="dialog" aria-label="Assistente do ERP Divino" aria-hidden={!aberto}
        className={`chat-janela fixed right-3 bottom-40 sm:bottom-24 z-[65] flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(6,20,40,.55)] ring-1 ring-ink-900/10 transition-[opacity,transform] duration-300 [transition-timing-function:cubic-bezier(.16,1,.3,1)] sm:right-5 ${
          grande ? 'h-[min(760px,calc(100svh-8rem))] w-[min(640px,calc(100vw-1.5rem))]' : 'h-[min(560px,calc(100svh-8rem))] w-[min(400px,calc(100vw-1.5rem))]'
        } ${aberto ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        <div className="flex items-center gap-3 bg-[linear-gradient(120deg,#0b2240,#13396d)] px-4 py-3.5 text-white">
          <span className="relative">
            <img src="/divino-assistente-laranja.png" alt="" width="40" height="40" className="size-10 rounded-full bg-white object-contain p-0.5" />
            <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b2240]" />
          </span>
          <div className="flex-1"><p className="font-bold leading-tight">Converse agora</p><p className="text-xs text-white/70">Assistente do ERP Divino</p></div>
          <button type="button" onClick={() => setGrande((v) => !v)} className="hidden size-9 place-items-center rounded-full hover:bg-white/10 sm:grid" aria-label={grande ? 'Diminuir' : 'Aumentar'}>{grande ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}</button>
          <button type="button" onClick={() => setAberto(false)} className="grid size-9 place-items-center rounded-full hover:bg-white/10" aria-label="Fechar"><X className="size-5" /></button>
        </div>

        <div ref={lista} className="flex-1 space-y-3 overflow-y-auto bg-[#f6f8fb] px-4 py-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.de === 'eu' ? 'justify-end' : 'items-end gap-2'}`}>
              {m.de === 'bot' && <img src="/divino-assistente-laranja.png" alt="" width="28" height="28" className="size-7 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-ink-900/10" />}
              <div className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed whitespace-pre-line ${m.de === 'eu' ? 'rounded-br-md bg-gold-500 text-white' : 'rounded-bl-md bg-white text-ink-900 shadow-[0_4px_14px_-8px_rgba(14,31,58,.35)]'}`}>
                {m.texto}
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) => (
                      <a key={l.href} href={l.href} onClick={() => { if (l.href.startsWith('#')) setAberto(false) }} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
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
        <div className="chat-balao fixed right-5 bottom-40 sm:bottom-24 z-[64] w-60 rounded-2xl bg-white p-3.5 pr-8 text-[14px] text-ink-900 shadow-[0_18px_45px_-15px_rgba(14,31,58,.5)] ring-1 ring-ink-900/10 rise">
          <button type="button" onClick={() => setBalao(false)} className="absolute top-2 right-2 text-ink-500 hover:text-ink-900" aria-label="Fechar aviso"><X className="size-4" /></button>
          <button type="button" className="text-left" onClick={() => { setAberto(true); setBalao(false) }}>Ficou com dúvida? <b className="text-gold-600">Fale com o assistente.</b></button>
        </div>
      )}

      <button
        type="button" onClick={() => { setAberto((v) => !v); setBalao(false) }} aria-label={aberto ? 'Fechar o assistente' : 'Abrir o assistente'} aria-expanded={aberto}
        className="chat-fab fixed right-4 bottom-[5.25rem] z-[66] grid size-16 place-items-center rounded-full bg-gold-500 text-white shadow-[0_16px_40px_-10px_rgba(218,97,22,.8)] transition-[transform,bottom] duration-300 hover:scale-105 sm:right-5 sm:bottom-5"
      >
        {aberto ? <X className="size-7" /> : <img src="/divino-assistente-laranja.png" alt="" width="44" height="44" className="size-11 rounded-full bg-white object-contain p-0.5" />}
      </button>
    </>
  )
}
