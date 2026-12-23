import { CheckCircle2, Loader2, Mail, MessageCircle, Send, User, Users, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Escolha } from './Escolha'
import { evento } from '../lib/consentimento'

/**
 * Pop-up de quem está parado no site: depois de 4 minutos sem mexer (mouse, teclado, rolagem ou toque),
 * abre um formulário curto para a equipe chamar. Aparece uma única vez por navegador e nunca para quem já mandou contato.
 * Vai para /api/contato como "Quero uma demonstração", com a origem "Pop-up do site".
 */
const PARADO_MS = 4 * 60 * 1000
const CHAVE = 'divino-popup-parado'
const FAIXAS = ['Só eu', '2 a 5', '6 a 15', '16 a 30', 'Mais de 30']
const campo = 'w-full rounded-xl border border-[#e3e8ef] bg-white py-3 pr-4 pl-11 text-[15px] text-ink-900 placeholder:text-ink-300 outline-none transition-[border-color,box-shadow] focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25'

export const marcarPopupVisto = () => { try { localStorage.setItem(CHAVE, '1') } catch { /* sem armazenamento */ } }

export function PopupParado() {
  const [aberto, setAberto] = useState(false)
  const [faixa, setFaixa] = useState('')
  const [estado, setEstado] = useState<'livre' | 'enviando' | 'ok' | string>('livre')

  useEffect(() => {
    try { if (localStorage.getItem(CHAVE)) return } catch { return }
    let t = 0
    const contar = () => { window.clearTimeout(t); t = window.setTimeout(() => {
      // Não interrompe quem está no meio de um formulário ou de uma janela.
      if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) { contar(); return }
      if (document.querySelector('[role="dialog"]:not([aria-hidden="true"])')) { contar(); return }
      marcarPopupVisto(); setAberto(true); parar()
    }, PARADO_MS) }
    const eventos = ['mousemove', 'keydown', 'scroll', 'touchstart', 'pointerdown'] as const
    const parar = () => { window.clearTimeout(t); eventos.forEach((e) => window.removeEventListener(e, contar)) }
    eventos.forEach((e) => window.addEventListener(e, contar, { passive: true }))
    contar()
    return parar
  }, [])

  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [aberto])

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = Object.fromEntries([...new FormData(e.currentTarget).entries()].map(([k, v]) => [k, String(v)]))
    setEstado('enviando')
    try {
      const r = await fetch('/api/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; erro?: string }
      if (r.ok && j.ok) evento('generate_lead', { method: 'popup_contato' })
      setEstado(r.ok && j.ok ? 'ok' : j.erro || 'Não conseguimos enviar agora.')
    } catch { setEstado('Sem conexão. Confira a internet e tente de novo.') }
  }

  if (!aberto) return null
  return (
    <div className="fixed inset-0 z-[85] grid place-items-center bg-[#0e1f3a]/60 p-4 backdrop-blur-[2px]" onClick={() => setAberto(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="popup-titulo" onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button type="button" onClick={() => setAberto(false)} aria-label="Fechar" className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full text-white/90 hover:bg-white/20 hover:text-white"><X className="size-5" /></button>
        <div className="bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_45%,#b8500f_100%)] px-6 pt-6 pb-5 text-white">
          <img src="/divino-assistente-laranja.png" alt="" aria-hidden className="size-14 rounded-2xl bg-white/15 object-contain p-1" />
          <h2 id="popup-titulo" className="lp-h mt-3 text-2xl leading-tight">Ficou com alguma dúvida?</h2>
          <p className="mt-1 text-[15px] text-white/90">Deixe seu contato e a gente mostra o ERP Divino funcionando na rotina da sua empresa.</p>
        </div>
        {estado === 'ok' ? (
          <div className="px-6 py-8 text-center" role="status">
            <CheckCircle2 className="mx-auto size-12 text-leaf-500" />
            <p className="lp-h mt-3 text-xl text-ink-900">Recebemos o seu contato!</p>
            <p className="mt-1 text-ink-700">A nossa equipe fala com você em breve.</p>
            <button type="button" onClick={() => setAberto(false)} className="mt-5 text-sm font-bold text-gold-600 underline underline-offset-4">Continuar no site</button>
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-3 px-6 py-5">
            <input type="hidden" name="assunto" value="Quero uma demonstração" />
            <input type="hidden" name="origem" value="Pop-up do site" />
            <label className="block"><span className="mb-1 block text-sm font-bold text-ink-800">Seu nome</span>
              <span className="relative block"><User className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-300" /><input name="nome" required minLength={2} maxLength={100} autoComplete="name" className={campo} placeholder="Nome e sobrenome" /></span></label>
            <label className="block"><span className="mb-1 block text-sm font-bold text-ink-800">Seu melhor e-mail</span>
              <span className="relative block"><Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-300" /><input name="email" type="email" required maxLength={160} autoComplete="email" className={campo} placeholder="voce@empresa.com.br" /></span></label>
            <label className="block"><span className="mb-1 block text-sm font-bold text-ink-800">WhatsApp com DDD</span>
              <span className="relative block"><MessageCircle className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-300" /><input name="telefone" type="tel" inputMode="tel" maxLength={30} autoComplete="tel" className={campo} placeholder="(11) 90000-0000" /></span></label>
            <div><span className="mb-1 flex items-center gap-1.5 text-sm font-bold text-ink-800"><Users className="size-4 text-ink-300" /> Total de funcionários</span>
              <Escolha name="funcionarios" opcoes={FAIXAS} value={faixa} onChange={setFaixa} placeholder="Selecione" /></div>
            <label className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden>Site <input name="site" tabIndex={-1} autoComplete="off" /></label>
            {estado !== 'livre' && estado !== 'enviando' && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{estado}</p>}
            <button type="submit" disabled={estado === 'enviando'} className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713] disabled:opacity-70">
              {estado === 'enviando' ? <><Loader2 className="size-4 animate-spin" /> Enviando…</> : <><Send className="size-4" /> Quero que me chamem</>}
            </button>
            <p className="text-center text-xs text-ink-500">Usamos os seus dados só para responder este contato.</p>
          </form>
        )}
      </div>
    </div>
  )
}
