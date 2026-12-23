import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { brand, menu } from '../content'
import { Cta } from './Cta'
import { abrirChat } from './Chatbot'

/** Sistema dos clientes (mudou de erp. para admin.). */
const ENTRAR = 'https://admin.divinoerp.com.br/login'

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

/** Fora da página inicial, os links #secao do menu levam para a seção na página inicial (/#secao). */
const doSite = (href?: string) => (href && href.startsWith('#') && href !== '#chat' && typeof window !== 'undefined' && window.location.pathname !== '/' ? `/${href}` : href)

export function Header() {
  const [open, setOpen] = useState(false)
  const [aberto, setAberto] = useState<string | null>(null)
  const [mobilGrupo, setMobilGrupo] = useState<string | null>(null)
  const fechar = useRef<number | undefined>(undefined)

  // Fecha com Esc, ao rolar e ao trocar de página/slide.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(null) }
    const rolar = () => setAberto(null)
    window.addEventListener('keydown', tecla)
    window.addEventListener('scroll', rolar, { passive: true })
    window.addEventListener('hashchange', rolar)
    return () => { window.removeEventListener('keydown', tecla); window.removeEventListener('scroll', rolar); window.removeEventListener('hashchange', rolar) }
  }, [])

  const abrir = (id: string) => { window.clearTimeout(fechar.current); setAberto(id) }
  // Saiu do menu (barra + painel): fecha logo. A folga curta evita piscar ao passar de um item para outro.
  const sair = () => { window.clearTimeout(fechar.current); fechar.current = window.setTimeout(() => setAberto(null), 120) }
  const grupo = menu.find((g) => g.id === aberto)

  return (
    <>
      <div className={`mm-fundo ${grupo ? 'is-open' : ''}`} aria-hidden onClick={() => setAberto(null)} />
      <header className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-[0_1px_0_rgba(15,27,45,0.08)] backdrop-blur-md" onPointerLeave={sair} onPointerEnter={() => window.clearTimeout(fechar.current)}>
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 xl:h-20">
          <Logo />
          <nav className="hidden flex-1 items-center justify-center xl:flex" aria-label="Principal">
            {menu.map((g) => (
              <div key={g.id} className={`mm-item ${aberto === g.id ? 'is-open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && abrir(g.id)}>
                <button type="button" className="mm-link" aria-expanded={aberto === g.id} aria-controls="mm-painel"
                  onClick={() => (aberto === g.id ? setAberto(null) : abrir(g.id))}
                  onFocus={() => abrir(g.id)}>
                  {g.rotulo}<ChevronDown className="size-4" />
                </button>
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <a href={ENTRAR} className="whitespace-nowrap rounded-full border border-ink-900/15 px-5 py-2 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-900/40" onPointerEnter={sair}>Entrar</a>
            <Cta href="/contratar" className="!rounded-full whitespace-nowrap px-5 py-2 text-sm">Contratar agora</Cta>
          </div>
          <button className="grid size-10 place-items-center rounded-xl text-ink-900 xl:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Painel do item aberto: só a altura do conteúdo. */}
        <div id="mm-painel" className={`mm-painel hidden xl:block ${grupo ? 'is-open' : ''}`} onPointerEnter={() => window.clearTimeout(fechar.current)}>
          {menu.map((g) => (
            <div key={g.id} className={g.id === aberto ? 'mm-in' : 'hidden'}>
              <a href={doSite(g.card.href)} className="mm-card" onClick={(e) => { setAberto(null); if (g.card.href === '#chat') { e.preventDefault(); abrirChat() } }}>
                <div className="mm-card-img"><img src={g.card.img} alt="" loading="lazy" style={g.card.contain ? { objectFit: 'contain', objectPosition: 'center bottom', padding: '12px 12px 0' } : undefined} /></div>
                <p className="mm-card-t">{g.card.titulo}</p>
                <p className="mm-card-d">{g.card.texto}</p>
                <span className="mm-cta">{g.card.cta} <ArrowRight className="size-4" /></span>
              </a>
              <div className="mm-cols">
                {g.colunas.map((c) => (
                  <div key={c.titulo}>
                    <p className="mm-col-t">{c.titulo}<i>.</i></p>
                    <ul className="mm-list">
                      {c.links.map((l) => (
                        <li key={l.rotulo}>
                          {l.chat
                            ? <button type="button" onClick={() => { setAberto(null); abrirChat() }}>{l.rotulo}</button>
                            : <a href={doSite(l.href)} onClick={() => setAberto(null)}>{l.rotulo}{l.tag && <span className="mm-tag">{l.tag}</span>}{l.preco && <span className="mm-preco">{l.preco}</span>}</a>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {open && (
          <nav className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-ink-900/10 px-5 pb-5 xl:hidden" aria-label="Principal (celular)">
            {menu.map((g) => (
              <div key={g.id} className="border-b border-ink-900/10">
                <button type="button" className="flex w-full items-center justify-between py-3.5 text-base font-semibold text-ink-900" aria-expanded={mobilGrupo === g.id} onClick={() => setMobilGrupo((v) => (v === g.id ? null : g.id))}>
                  {g.rotulo}<ChevronDown className={`size-4 transition-transform ${mobilGrupo === g.id ? 'rotate-180 text-gold-500' : ''}`} />
                </button>
                {mobilGrupo === g.id && (
                  <div className="grid gap-1 pb-3">
                    {g.colunas.flatMap((c) => c.links).map((l) =>
                      l.chat
                        ? <button key={l.rotulo} type="button" className="py-2 text-left text-[15px] text-ink-700" onClick={() => { setOpen(false); abrirChat() }}>{l.rotulo}</button>
                        : <a key={l.rotulo} href={doSite(l.href)} onClick={() => setOpen(false)} className="py-2 text-[15px] text-ink-700">{l.rotulo}</a>)}
                  </div>
                )}
              </div>
            ))}
            <a href={ENTRAR} className="mt-4 flex w-full justify-center rounded-full border border-ink-900/15 px-4 py-3 font-semibold text-ink-900">Entrar</a>
            <Cta href="/contratar" onClick={() => setOpen(false)} className="!rounded-full mt-2 flex w-full px-4 py-3">Contratar agora</Cta>
          </nav>
        )}
      </header>
    </>
  )
}
