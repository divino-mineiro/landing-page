import { ArrowLeft, CheckCircle2, Clock, Lightbulb, Loader2, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Footer } from './Footer'
import { Logo } from './Header'
import { Escolha } from './Escolha'

/** /sugestoes: formulário que vai para sugestoes@divinoerp.com.br (server/contato.mjs, até 5 a cada 15 minutos). */
const ASSUNTOS = ['Nova função', 'Melhoria em uma tela', 'Problema ou erro', 'Planos e pagamento', 'Outro assunto']
const campo = 'w-full rounded-xl border border-[#f0dfcf] bg-[#fffaf6] px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-300 outline-none transition-[border-color,box-shadow] hover:border-[#e8c9ad] focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/25'
const rotulo = 'mb-1.5 block text-sm font-bold text-ink-800'

type Estado = { t: 'livre' } | { t: 'enviando' } | { t: 'ok' } | { t: 'erro'; msg: string; limite?: boolean }

export function SugestoesPagina() {
  const [assunto, setAssunto] = useState('Nova função')
  const [texto, setTexto] = useState('')
  const [estado, setEstado] = useState<Estado>({ t: 'livre' })
  useEffect(() => { document.title = 'Sugestões — ERP Divino' }, [])

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = Object.fromEntries([...new FormData(e.currentTarget).entries()].map(([k, v]) => [k, String(v)]))
    if (texto.trim().length < 10) { setEstado({ t: 'erro', msg: 'Conte um pouco mais da sua sugestão (pelo menos 10 letras).' }); return }
    setEstado({ t: 'enviando' })
    try {
      const r = await fetch('/api/sugestao', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; erro?: string; limite?: boolean }
      if (r.ok && j.ok) { setEstado({ t: 'ok' }); setTexto('') }
      else setEstado({ t: 'erro', msg: j.erro || 'Não conseguimos enviar agora.', limite: j.limite })
    } catch {
      setEstado({ t: 'erro', msg: 'Sem conexão. Confira a internet e tente de novo.' })
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fffaf6]">
      <header className="border-b border-ink-900/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          <a href="/" className="flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-gold-600"><ArrowLeft size={16} /> Voltar ao site</a>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-10 px-5 py-12 sm:py-16 md:grid-cols-[1fr_1.25fr]">
        <div>
          <span className="grid size-12 place-items-center rounded-2xl bg-white text-[#e8701c] shadow-[0_12px_26px_-16px_rgba(184,80,15,.8)]"><Lightbulb className="size-6" /></span>
          <h1 className="lp-h mt-5 text-4xl leading-tight grad-text">Sugestões</h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-700">Conte o que podemos melhorar no ERP Divino. Cada sugestão chega direto para a equipe que cria o sistema.</p>
          <ul className="mt-6 space-y-3 text-[15px] text-ink-700">
            <li><b className="text-ink-900">Diga a tela e a rotina:</b> qual parte do sistema você usa e o que facilitaria o seu dia.</li>
            <li><b className="text-ink-900">Achou um erro?</b> Conte o que fez, o que esperava e o que aconteceu.</li>
            <li><b className="text-ink-900">Sem dados sensíveis:</b> não coloque senhas, dados de clientes ou documentos.</li>
          </ul>
        </div>

        {estado.t === 'ok' ? (
          <div className="self-start rounded-3xl bg-white p-8 text-center shadow-[0_30px_60px_-30px_rgba(14,31,58,.4)]" role="status">
            <CheckCircle2 className="mx-auto size-12 text-leaf-500" />
            <p className="lp-h mt-4 text-2xl text-ink-900">Obrigado pela sugestão!</p>
            <p className="mt-2 text-ink-700">Ela chegou para a nossa equipe. Se você deixou o e-mail, respondemos por lá.</p>
            <button type="button" onClick={() => setEstado({ t: 'livre' })} className="mt-6 text-sm font-bold text-gold-600 underline underline-offset-4">Enviar outra sugestão</button>
          </div>
        ) : (
          <form onSubmit={enviar} className="self-start rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,31,58,.4)] sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className={rotulo}>Seu nome</span>
                <input name="nome" maxLength={100} autoComplete="name" className={campo} placeholder="Opcional" />
              </label>
              <label>
                <span className={rotulo}>E-mail para resposta</span>
                <input name="email" type="email" maxLength={160} autoComplete="email" className={campo} placeholder="Opcional" />
              </label>
              <label className="sm:col-span-2">
                <span className={rotulo}>Empresa</span>
                <input name="empresa" maxLength={120} autoComplete="organization" className={campo} placeholder="Opcional" />
              </label>
              <div className="sm:col-span-2">
                <span className={rotulo}>Assunto</span>
                <Escolha name="assunto" opcoes={ASSUNTOS} value={assunto} onChange={setAssunto} />
              </div>
              <label className="sm:col-span-2">
                <span className={rotulo}>Sua sugestão *</span>
                <textarea name="mensagem" required rows={6} maxLength={4000} value={texto} onChange={(e) => setTexto(e.target.value)} className={`${campo} resize-y`}
                  placeholder="Conte o que você gostaria que o sistema fizesse ou o que poderia melhorar." />
                <small className="mt-1 block text-xs text-ink-500">{texto.length}/4000 · Até 5 sugestões a cada 15 minutos.</small>
              </label>
              <label className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden>Site <input name="site" tabIndex={-1} autoComplete="off" /></label>
            </div>
            {estado.t === 'erro' && (estado.limite ? (
              <div className="mt-4 flex gap-3 rounded-xl border border-[#f6c46b] bg-[#fff7e6] px-4 py-3 text-sm text-[#8a4b00]" role="alert">
                <Clock className="mt-0.5 size-4 shrink-0" />
                <div><b>Sugestão não enviada</b><p className="mt-0.5">{estado.msg.replace(/^Sua sugestão não foi enviada: (.)/, (_, c: string) => c.toUpperCase())}</p></div>
              </div>
            ) : <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{estado.msg}</p>)}
            <button type="submit" disabled={estado.t === 'enviando'}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] transition-colors hover:bg-[#c55713] disabled:opacity-70">
              {estado.t === 'enviando' ? <><Loader2 className="size-4 animate-spin" /> Enviando…</> : <><Send className="size-4" /> Enviar sugestão</>}
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  )
}
