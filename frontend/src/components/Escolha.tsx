import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

/** Lista de opções no estilo do site (no lugar do <select> do navegador). O valor vai num input escondido. */
export function Escolha({ name, opcoes, value, onChange, placeholder = 'Escolha', className = '' }: {
  name: string
  opcoes: readonly string[]
  value: string
  onChange: (v: string) => void
  placeholder?: string
  className?: string
}) {
  const [aberto, setAberto] = useState(false)
  const [foco, setFoco] = useState(0)
  const caixa = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])

  function abrir() { setFoco(Math.max(0, opcoes.indexOf(value))); setAberto(true) }
  function escolher(v: string) { onChange(v); setAberto(false) }
  function teclas(e: KeyboardEvent) {
    if (!aberto && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrir(); return }
    if (!aberto) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setFoco((f) => Math.min(opcoes.length - 1, f + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setFoco((f) => Math.max(0, f - 1)) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(opcoes[foco]) }
    else if (e.key === 'Escape' || e.key === 'Tab') setAberto(false)
  }

  return (
    <div ref={caixa} className={`relative ${className}`}>
      <input type="hidden" name={name} value={value} />
      <button type="button" onClick={() => (aberto ? setAberto(false) : abrir())} onKeyDown={teclas}
        aria-haspopup="listbox" aria-expanded={aberto} aria-controls={id}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-[#fffaf6] px-4 py-3 text-left text-[15px] transition-[border-color,box-shadow] outline-none ${aberto ? 'border-gold-500 ring-2 ring-gold-500/25' : 'border-[#f0dfcf] hover:border-[#e8c9ad]'} focus-visible:border-gold-500 focus-visible:ring-2 focus-visible:ring-gold-500/25`}>
        <span className={value ? 'text-ink-900' : 'text-ink-300'}>{value || placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-gold-500 transition-transform ${aberto ? 'rotate-180' : ''}`} />
      </button>
      {aberto && (
        <ul id={id} role="listbox" className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-y-auto rounded-2xl border border-[#f0dfcf] bg-white p-1.5 shadow-[0_24px_50px_-18px_rgba(14,31,58,.45)]">
          {opcoes.map((o, i) => (
            <li key={o} role="option" aria-selected={o === value}
              onPointerEnter={() => setFoco(i)} onClick={() => escolher(o)}
              className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[15px] ${i === foco ? 'bg-orange-50' : ''} ${o === value ? 'font-bold text-gold-600' : 'text-ink-800'}`}>
              {o}
              {o === value && <Check className="size-4 shrink-0" strokeWidth={3} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
