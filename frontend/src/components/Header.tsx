import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brand, nav } from '../content'
import { Cta } from './Cta'

/** `href={null}`: só a marca, sem link (landings de venda não levam ao site institucional). */
export function Logo({ light = false, href = '/#topo' }: { light?: boolean; href?: string | null }) {
  const Tag = href === null ? 'span' : 'a'
  return (
    <Tag {...(href === null ? {} : { href, 'aria-label': `${brand.name} — início` })} className="flex items-center gap-2.5">
      {/* "D" do ERP Divino: laranja no fundo claro; branco no fundo escuro ou laranja. Sem fundo. */}
      <img src={light ? '/divino-d-branco.webp' : '/divino-d-laranja.webp'} alt="" width="40" height="40" className="size-10 shrink-0 object-contain" />
      <span className={`whitespace-nowrap text-lg font-bold tracking-tight ${light ? 'text-paper' : 'text-ink-900'}`}>
        {brand.name}
      </span>
    </Tag>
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
        scrolled || open ? 'bg-white/95 shadow-[0_1px_0_rgba(15,27,45,0.08)] backdrop-blur-md' : 'bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo light={onDark} />
        <nav className="ml-8 hidden items-center gap-5 xl:flex" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`whitespace-nowrap text-sm font-medium transition-colors ${onDark ? 'text-white/80 hover:text-white' : 'text-ink-700 hover:text-ink-950'}`}>
              {n.label}
            </a>
          ))}
          <Cta href="/contratar" className="!rounded-full whitespace-nowrap px-5 py-2 text-sm">
            Contratar agora
          </Cta>
        </nav>
        <button
          className={`grid size-10 place-items-center rounded-xl xl:hidden ${onDark ? 'text-white' : 'text-ink-900'}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ink-900/10 px-5 pb-5 xl:hidden" aria-label="Principal (celular)">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-ink-800">
              {n.label}
            </a>
          ))}
          <Cta href="/contratar" onClick={() => setOpen(false)} className="!rounded-full mt-2 flex w-full px-4 py-3">
            Contratar agora
          </Cta>
        </nav>
      )}
    </header>
  )
}
