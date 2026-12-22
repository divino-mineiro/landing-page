// Termos e Privacidade abertos por cima da página de venda: nada leva ao site institucional.
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { pages } from '../components/SitePage'

export type Legal = '/termos-de-uso' | '/privacidade'
export const ABRIR_LEGAL = 'divino:abrir-legal'
/** Termos e Privacidade são documentos em PDF: abrem numa nova aba, sem tirar a pessoa da página de venda. */
export const DOC_LEGAL: Record<Legal, string> = { '/termos-de-uso': '/docs/termos-de-uso.pdf', '/privacidade': '/docs/politica-de-privacidade.pdf' }
export const abrirLegal = (p: Legal) => { window.open(DOC_LEGAL[p], '_blank', 'noopener') }

export function TextoLegal({ qual, fechar }: { qual: Legal | null; fechar: () => void }) {
  useEffect(() => {
    if (!qual) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') fechar() }
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [qual, fechar])
  if (!qual) return null
  const p = pages[qual]
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0e1f3a]/70 p-4" onClick={fechar}>
      <div role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-ink-900 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="lp-h text-2xl">{p.title}</h2>
          <button type="button" onClick={fechar} aria-label="Fechar" className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ec6a12] text-white"><X className="size-5" /></button>
        </div>
        <p className="mt-2 text-ink-700">{p.intro}</p>
        <div className="mt-6 space-y-5">
          {p.sections.map((s) => (
            <section key={s.title}>
              <h3 className="font-extrabold">{s.title}</h3>
              <p className="mt-1 leading-relaxed text-ink-700">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
