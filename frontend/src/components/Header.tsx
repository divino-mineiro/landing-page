import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brand, nav, trial } from '../content'
import { Cta } from './Cta'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#topo" className="flex items-center gap-2.5" aria-label={`${brand.name} — início`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="8" fill={light ? '#f7f4ee' : '#0f1b2d'} />
        <path d="M9 22V10h7a6 6 0 0 1 0 12H9Z" fill="none" stroke="#f39416" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="23.5" cy="8.5" r="2.2" fill="#f39416" />
      </svg>
      <span className={`whitespace-nowrap text-lg font-bold tracking-tight ${light ? 'text-paper' : 'text-ink-900'}`}>
        {brand.name}
      </span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onDark = false

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        scrolled || open ? 'bg-paper/90 shadow-[0_1px_0_rgba(15,27,45,0.08)] backdrop-blur-md' : 'bg-white border-b border-[#ded3c8]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo light={onDark} />
        <nav className="ml-8 hidden items-center gap-5 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`whitespace-nowrap text-sm font-medium transition-colors ${onDark ? 'text-white/80 hover:text-white' : 'text-ink-700 hover:text-ink-950'}`}>
              {n.label}
            </a>
          ))}
          <Cta intent="demo" variant="outline" className="!border-2 !border-gold-500 whitespace-nowrap px-4 py-2 text-sm !text-gold-500">
            Contratar agora
          </Cta>
          <Cta intent="trial" className="whitespace-nowrap px-4 py-2 text-sm">
            {trial.cta}
          </Cta>
          <a href="#" className="hidden whitespace-nowrap text-sm text-ink-700 xl:inline">Já é cliente? <b className="text-gold-500">Entrar</b></a>
        </nav>
        <button
          className={`grid size-10 place-items-center rounded-xl lg:hidden ${onDark ? 'text-white' : 'text-ink-900'}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ink-900/10 px-5 pb-5 lg:hidden" aria-label="Principal (celular)">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-ink-800">
              {n.label}
            </a>
          ))}
          <Cta intent="trial" onClick={() => setOpen(false)} className="mt-2 flex w-full px-4 py-3">
            {trial.cta}
          </Cta>
        </nav>
      )}
    </header>
  )
}
