import { CircleCheck, LoaderCircle, MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { brand, companySizes, currentSystems, revenueRanges, segments, trial, whatsappMessage } from '../content'
import { ApiError, submitLead, type LeadPayload } from '../lib/api'
import { onIntent, type Intent } from '../lib/intent'
import { Turnstile, TURNSTILE_SITE_KEY } from './Turnstile'

type Status = 'idle' | 'sending' | 'done' | 'error'

const empty = {
  name: '',
  email: '',
  phone: '',
  company: '',
  segment: '',
  companySize: '',
  currentSystem: '',
  monthlyRevenue: '',
  message: '',
  website: '',
}
type Field = keyof typeof empty

const REDIRECT_SECONDS = 5

function maskPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const inputCls =
  'mt-1.5 w-full rounded-xl border border-[#ded3c8] bg-white px-3 h-11 text-sm text-ink-950 outline-none transition-[border-color,box-shadow] placeholder:text-ink-300 focus:border-ink-700 focus:ring-2 focus:ring-gold-500/25 aria-[invalid=true]:border-red-500'

const copy: Record<Intent, { kicker: string; title: string; text: string; button: string }> = {
  trial: {
    kicker: `${trial.days} dias grátis`,
    title: `Comece seu teste grátis do ${brand.name}.`,
    text: 'Preencha em um minuto. Assim que enviar, você cai no nosso WhatsApp e a equipe libera seu acesso e ajuda na configuração.',
    button: 'Liberar meu teste grátis',
  },
  demo: {
    kicker: 'Demonstração gratuita',
    title: `Veja o ${brand.name} funcionando com os dados da sua empresa.`,
    text: 'Preencha em um minuto. Assim que enviar, você cai no nosso WhatsApp para marcar uma conversa de 30 minutos.',
    button: 'Quero uma demonstração',
  },
}

export function LeadForm() {
  const [intent, setIntentState] = useState<Intent>('trial')
  const [form, setForm] = useState(empty)
  const [token, setToken] = useState<string | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [waLink, setWaLink] = useState('')
  const [countdown, setCountdown] = useState<number | null>(null)
  const timer = useRef<number | null>(null)

  useEffect(() => onIntent(setIntentState), [])

  // Depois de enviar, conta alguns segundos e abre o WhatsApp
  useEffect(() => {
    if (countdown === null) return
    if (countdown === 0) {
      window.location.href = waLink
      return
    }
    timer.current = window.setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [countdown, waLink])

  const set = (k: Field) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: k === 'phone' ? maskPhone(e.target.value) : e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (TURNSTILE_SITE_KEY && !token) {
      setStatus('error')
      setError('Confirme a verificação de segurança abaixo.')
      return
    }
    setStatus('sending')
    setError('')
    setFieldErrors({})
    try {
      const payload: LeadPayload = { ...form, intent, turnstileToken: token }
      await submitLead(payload)
      const msg = whatsappMessage(intent, form.name.trim().split(' ')[0], form.company.trim())
      setWaLink(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(msg)}`)
      setStatus('done')
      setCountdown(REDIRECT_SECONDS)
      setForm(empty)
    } catch (err) {
      setStatus('error')
      if (err instanceof ApiError) {
        setError(err.message)
        setFieldErrors(err.fields)
      } else setError('Algo deu errado ao enviar. Tente de novo.')
      setToken(null)
      setResetKey((k) => k + 1)
    }
  }

  const err = (k: string) => fieldErrors[k] && <span className="mt-1 block text-sm text-red-600">{fieldErrors[k]}</span>

  const input = (k: Field, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="text-sm font-medium text-ink-800">{label}</span>
      <input className={inputCls} value={form[k]} onChange={set(k)} aria-invalid={!!fieldErrors[k]} {...props} />
      {err(k)}
    </label>
  )

  const select = (k: Field, label: string, options: string[], required = false) => (
    <label className="block">
      <span className="text-sm font-medium text-ink-800">
        {label}
        {!required && <span className="font-normal text-ink-500"> (opcional)</span>}
      </span>
      <select className={inputCls} value={form[k]} onChange={set(k)} aria-invalid={!!fieldErrors[k]} required={required}>
        <option value="">Selecione</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {err(k)}
    </label>
  )

  const c = copy[intent]

  return (
    <section id="contato" className="relative overflow-hidden brand-gradient py-24">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(232,181,74,0.18),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="text-paper">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">{c.kicker}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{c.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-300">{c.text}</p>
          {intent === 'trial' && <p className="mt-4 text-sm text-ink-300">{trial.note}</p>}
          <a
            href={`https://wa.me/${brand.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-medium text-gold-400 underline-offset-4 hover:underline"
          >
            <MessageCircle className="size-5" />
            Tem dúvidas antes? Fale com a gente no WhatsApp
          </a>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-2xl sm:p-8">
          {status === 'done' ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center" role="status">
              <CircleCheck className="size-12 text-leaf-500" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink-950">Recebemos seus dados!</h3>
              <p className="mt-2 max-w-sm text-ink-700">
                {countdown !== null && countdown > 0
                  ? `Abrindo o WhatsApp em ${countdown}s para continuarmos por lá…`
                  : 'Continue a conversa no WhatsApp para darmos o próximo passo.'}
              </p>
              <a
                href={waLink}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-leaf-500 px-6 py-3.5 font-semibold text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.97]"
              >
                <MessageCircle className="size-5" />
                Abrir WhatsApp agora
              </a>
              {countdown !== null && countdown > 0 && (
                <button onClick={() => setCountdown(null)} className="mt-4 text-sm font-medium text-ink-500 underline underline-offset-4">
                  Ficar nesta página
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2" role="radiogroup" aria-label="O que você quer">
                <div className="grid grid-cols-2 gap-1 rounded-xl bg-paper-2 p-1">
                  {(['trial', 'demo'] as Intent[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={intent === opt}
                      onClick={() => setIntentState(opt)}
                      className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-[background-color,color,box-shadow] ${
                        intent === opt ? 'bg-white text-ink-950 shadow-sm' : 'text-ink-500 hover:text-ink-800'
                      }`}
                    >
                      {opt === 'trial' ? (
                        <>
                          <span className="sm:hidden">Teste grátis</span>
                          <span className="hidden sm:inline">Testar {trial.days} dias grátis</span>
                        </>
                      ) : (
                        <>
                          <span className="sm:hidden">Demonstração</span>
                          <span className="hidden sm:inline">Ver uma demonstração</span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">{input('name', 'Nome', { required: true, autoComplete: 'name', maxLength: 120 })}</div>
              {input('email', 'E-mail', { type: 'email', required: true, autoComplete: 'email', maxLength: 160 })}
              {input('phone', 'WhatsApp', { type: 'tel', required: true, autoComplete: 'tel', inputMode: 'tel', placeholder: '(00) 00000-0000' })}
              {input('company', 'Empresa', { required: true, autoComplete: 'organization', maxLength: 120 })}
              {select('segment', 'Segmento', segments, true)}
              {select('companySize', 'Tamanho da equipe', companySizes, true)}
              {select('currentSystem', 'O que usa hoje', currentSystems)}
              <div className="sm:col-span-2">{select('monthlyRevenue', 'Faturamento mensal', revenueRanges)}</div>

              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-ink-800">
                  O que você precisa resolver? <span className="font-normal text-ink-500">(opcional)</span>
                </span>
                <textarea className={`${inputCls} min-h-20 resize-y`} value={form.message} onChange={set('message')} maxLength={1000} />
              </label>

              {/* honeypot: invisível para pessoas, bots preenchem */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={set('website')}
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
                aria-hidden
              />
              <div className="sm:col-span-2">
                <Turnstile onToken={setToken} resetKey={resetKey} />
              </div>
              {status === 'error' && error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 font-semibold text-white transition hover:opacity-90 active:scale-[0.97] disabled:opacity-70 sm:col-span-2"
              >
                {status === 'sending' && <LoaderCircle className="size-4 animate-spin" />}
                {status === 'sending' ? 'Enviando…' : c.button}
              </button>
              <p className="text-xs leading-relaxed text-ink-500 sm:col-span-2">
                Ao enviar, você abre uma conversa no WhatsApp com a nossa equipe. Usamos seus dados só para esse contato, conforme a LGPD.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
