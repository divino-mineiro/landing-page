import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { brand } from '../content'
import { assuntoDe, assuntos, onIntent, type Assunto } from '../lib/intent'
import { Escolha } from './Escolha'
import { marcarPopupVisto } from './PopupParado'
import { evento } from '../lib/consentimento'

const ramos = ['Restaurante', 'Pizzaria', 'Hamburgueria', 'Lanchonete ou padaria', 'Mercado', 'Salão de beleza', 'Outro comércio']

type Estado = { t: 'livre' } | { t: 'enviando' } | { t: 'ok' } | { t: 'erro'; msg: string }

const campo = 'w-full rounded-xl border border-[#f0dfcf] bg-[#fffaf6] px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-300 outline-none transition-[border-color,box-shadow] hover:border-[#e8c9ad] focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/25'
const rotulo = 'mb-1.5 block text-sm font-bold text-ink-800'

/** Formulário de contato: envia para /api/contato, que manda o e-mail pelo Resend. */
type Props = {
  titulo?: string
  subtitulo?: string
  botao?: string
  /** Assunto travado (landings de venda): some o seletor e o assunto vai escondido. */
  assuntoFixo?: Assunto
  /** De qual página veio o contato (aparece no e-mail). */
  origem?: string
  /** Texto que vai no começo da mensagem (ex.: as funções escolhidas em /montar-plano). */
  anexo?: string
}

export function ContatoForm({ titulo = 'Ficou com alguma dúvida?', subtitulo = 'Preencha e a nossa equipe responde no seu e-mail.', botao = 'Enviar', assuntoFixo, origem, anexo }: Props = {}) {
  // Vindo de outra página com ?assunto=customer (ex.: Customer em /contratar), o formulário já abre com o assunto marcado.
  const [assunto, setAssunto] = useState<Assunto>(() => assuntoFixo ?? (new URLSearchParams(window.location.search).get('assunto') === 'customer' ? 'Plano Customer (personalizado)' : 'Quero uma demonstração'))
  const [ramo, setRamo] = useState('')
  const [estado, setEstado] = useState<Estado>({ t: 'livre' })

  useEffect(() => onIntent((i) => { if (!assuntoFixo) setAssunto(assuntoDe(i)); setEstado({ t: 'livre' }) }), [assuntoFixo])

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const dados = Object.fromEntries([...f.entries()].map(([k, v]) => [k, String(v)]))
    if (anexo) dados.mensagem = `${anexo}\n\n${dados.mensagem ?? ''}`.trim()
    setEstado({ t: 'enviando' })
    try {
      const r = await fetch('/api/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; erro?: string }
      if (r.ok && j.ok) { setEstado({ t: 'ok' }); marcarPopupVisto(); evento('generate_lead', { method: 'formulario_contato' }) }
      else setEstado({ t: 'erro', msg: j.erro || 'Não conseguimos enviar agora.' })
    } catch {
      setEstado({ t: 'erro', msg: 'Sem conexão. Confira a internet e tente de novo.' })
    }
  }

  if (estado.t === 'ok') {
    return (
      <div className="rounded-3xl bg-white p-8 text-center text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)]" role="status">
        <CheckCircle2 className="mx-auto size-12 text-leaf-500" />
        <p className="lp-h mt-4 text-2xl">Recebemos o seu contato!</p>
        <p className="mt-2 text-ink-700">A nossa equipe vai responder no e-mail que você informou.</p>
        <button type="button" onClick={() => setEstado({ t: 'livre' })} className="mt-6 text-sm font-bold text-gold-600 underline underline-offset-4">Enviar outra mensagem</button>
      </div>
    )
  }

  const enviando = estado.t === 'enviando'
  return (
    <form onSubmit={enviar} className="rounded-3xl bg-white p-6 text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)] sm:p-8" noValidate={false}>
      <div className="mb-6">
        <h3 className="lp-h text-2xl text-ink-900">{titulo}</h3>
        <p className="mt-1 text-sm text-ink-700">{subtitulo}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={rotulo}>Seu nome *</span>
          <input name="nome" required minLength={2} maxLength={100} autoComplete="name" className={campo} placeholder="Como podemos te chamar?" />
        </label>
        <label>
          <span className={rotulo}>E-mail *</span>
          <input name="email" type="email" required maxLength={160} autoComplete="email" className={campo} placeholder="voce@empresa.com.br" />
        </label>
        <label>
          <span className={rotulo}>WhatsApp</span>
          <input name="telefone" type="tel" maxLength={30} autoComplete="tel" inputMode="tel" className={campo} placeholder="(11) 90000-0000" />
        </label>
        <label>
          <span className={rotulo}>Nome da empresa</span>
          <input name="empresa" maxLength={120} autoComplete="organization" className={campo} />
        </label>
        <div>
          <span className={rotulo}>Tipo de negócio</span>
          <Escolha name="ramo" opcoes={ramos} value={ramo} onChange={setRamo} />
        </div>
        {assuntoFixo ? (
          <input type="hidden" name="assunto" value={assuntoFixo} />
        ) : (
          <div className="sm:col-span-2">
            <span className={rotulo}>Assunto</span>
            <Escolha name="assunto" opcoes={assuntos} value={assunto} onChange={(v) => setAssunto(v as Assunto)} />
          </div>
        )}
        {origem && <input type="hidden" name="origem" value={origem} />}
        <label className="sm:col-span-2">
          <span className={rotulo}>Conte um pouco da sua rotina</span>
          <textarea name="mensagem" rows={4} maxLength={anexo ? 3000 - anexo.length - 2 : 3000} className={`${campo} resize-y`} placeholder="Quantas pessoas na equipe, o que mais dá trabalho hoje..." />
        </label>
        {/* Só robôs preenchem este campo. */}
        <label className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden>
          Site <input name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {estado.t === 'erro' && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {estado.msg}{brand.email && <> Se preferir, escreva para <a className="font-bold underline" href={`mailto:${brand.email}`}>{brand.email}</a>.</>}
        </p>
      )}
      <button type="submit" disabled={enviando}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 text-sm font-bold tracking-wide text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] transition-[background-color,transform] hover:bg-[#c55713] active:scale-[0.97] disabled:opacity-70">
        {enviando ? <><Loader2 className="size-4 animate-spin" /> Enviando…</> : <><Send className="size-4" /> {botao}</>}
      </button>
      <p className="mt-3 text-center text-xs text-ink-500">Usamos os seus dados só para responder este contato.</p>
    </form>
  )
}
