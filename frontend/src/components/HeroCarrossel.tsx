import { ArrowRight, ChevronLeft, ChevronRight, House, type LucideIcon } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { brand } from '../content'

/**
 * Topo da landing em carrossel (como o da Company Hero): um slide por vez, passando de lado
 * sozinho, com abas e barra de progresso embaixo, setas e arraste no celular.
 * Só o primeiro slide é a abertura com a foto e o título grande; os outros são as seções da
 * landing do jeito que eram (recebidas em `slides`). A altura acompanha o slide da vez.
 * Os links do menu (#equipe, #recursos, #compras, #pagamentos, #visao-geral) abrem o slide certo.
 */

const DURACAO = 9000
const an = (i: number) => ({ '--i': i }) as CSSProperties

/** `icone`: o que aparece na barra de baixo no celular (no lugar do nome). */
export type SlideSecao = { id: string; aba: string; icone: LucideIcon; conteudo: ReactNode }

function Abertura() {
  return (
    <div className="hc-sl foto">
      <img src="/hero-escritorio.webp" alt="" className="hc-bgi" width="1875" height="839" fetchPriority="high" />
      <div className="hc-sh" />
      <div className="hc-in">
        <div className="hc-cp">
          <span className="hc-ey hc-an" style={an(0)}>{brand.name}</span>
          <h1 className="hc-tt hc-an" style={an(1)}>O gerente que <em>nunca tira folga</em></h1>
          <p className="hc-tx hc-an" style={an(2)}>Passa o serviço para a equipe, confere com foto, controla o ponto, vigia os preços e te avisa quando algo sai do trilho.</p>
          <div className="hc-an mt-2 flex flex-wrap gap-3" style={an(3)}>
            <a href="/contratar" className="hc-bt">Contratar agora<ArrowRight className="size-4" /></a>
            <a href="#recursos" className="hc-bt2">Ver o que ele faz</a>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Lista que rola de lado (ex.: os celulares das Compras): o arraste nela não troca de slide. */
function dentroDeRolagem(alvo: EventTarget | null) {
  for (let el = alvo as HTMLElement | null; el; el = el.parentElement) {
    if (el.dataset?.arrastar !== undefined) return true
    if (el.classList?.contains('hc-vp')) return false
  }
  return false
}

export function HeroCarrossel({ slides: secoes }: { slides: SlideSecao[] }) {
  const slides: SlideSecao[] = [{ id: 'topo', aba: 'Início', icone: House, conteudo: <Abertura /> }, ...secoes]
  const total = slides.length
  const [atual, setAtual] = useState(0)
  const [parado, setParado] = useState(false)
  const [visivel, setVisivel] = useState(true)
  const [lendo, setLendo] = useState(false)
  const [altura, setAltura] = useState<number | undefined>(undefined)
  const [semAuto] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const raiz = useRef<HTMLElement>(null)
  const barra = useRef<HTMLDivElement>(null)
  const [alturaBarra, setAlturaBarra] = useState(80)
  const pags = useRef<(HTMLDivElement | null)[]>([])
  const toque = useRef<{ x: number; y: number; livre: boolean } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const restante = useRef(DURACAO)
  const inicio = useRef(0)

  const ir = useCallback((i: number) => {
    setAtual(((i % total) + total) % total)
    restante.current = DURACAO
    inicio.current = Date.now()
  }, [total])

  // A janela do carrossel fica com a altura do slide da vez (as seções têm alturas diferentes).
  useLayoutEffect(() => {
    const el = pags.current[atual]
    if (!el) return
    const medir = () => setAltura(el.offsetHeight)
    medir()
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    return () => obs.disconnect()
  }, [atual])

  // Todo slide ocupa a tela até a barra das abas: a barra fica sempre no rodapé, em qualquer slide.
  useLayoutEffect(() => {
    const el = barra.current
    if (!el) return
    const medir = () => setAlturaBarra(el.offsetHeight)
    medir()
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Avança sozinho; pausa com o mouse nas abas, com a aba do navegador escondida ou fora da tela.
  useEffect(() => {
    window.clearTimeout(timer.current)
    if (semAuto || parado || !visivel || lendo) {
      if (inicio.current) restante.current = Math.max(500, restante.current - (Date.now() - inicio.current))
      return
    }
    inicio.current = Date.now()
    timer.current = window.setTimeout(() => ir(atual + 1), restante.current)
    return () => window.clearTimeout(timer.current)
  }, [atual, parado, visivel, lendo, semAuto, ir])

  // Quem desceu para ler um slide comprido não é interrompido: só troca sozinho com o topo à vista.
  useEffect(() => {
    const rolar = () => setLendo(window.scrollY > 160)
    rolar()
    window.addEventListener('scroll', rolar, { passive: true })
    return () => window.removeEventListener('scroll', rolar)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting && !document.hidden), { threshold: 0 })
    const vis = () => setVisivel(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    if (raiz.current) obs.observe(raiz.current)
    return () => { document.removeEventListener('visibilitychange', vis); obs.disconnect() }
  }, [])

  // Links do menu e do texto: #compras, #pagamentos... abrem o slide e sobem até o carrossel.
  const ids = slides.map((s) => s.id).join(',')
  useEffect(() => {
    const lista = ids.split(',')
    const porHash = () => {
      const i = lista.indexOf(window.location.hash.slice(1))
      if (i < 0) return
      ir(i)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    porHash()
    window.addEventListener('hashchange', porHash)
    return () => window.removeEventListener('hashchange', porHash)
  }, [ids, ir])

  return (
    <section
      ref={raiz} id="topo" aria-roledescription="carrossel" aria-label="Conheça o ERP Divino"
      className={`hc ${parado ? 'parado' : ''} ${semAuto ? 'sem-auto' : ''}`} style={{ '--hc-barra': `${alturaBarra}px` } as CSSProperties}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') ir(atual + 1); if (e.key === 'ArrowLeft') ir(atual - 1) }}
    >
      <div
        className="hc-vp" style={{ height: altura }}
        onTouchStart={(e) => { toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, livre: !dentroDeRolagem(e.target) } }}
        onTouchEnd={(e) => {
          const t = toque.current; toque.current = null
          if (!t || !t.livre) return
          const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(atual + (dx < 0 ? 1 : -1))
        }}
      >
        <div className="hc-trk" style={{ transform: `translateX(-${atual * 100}%)` }}>
          {slides.map((s, i) => (
            <div
              key={s.id} ref={(el) => { pags.current[i] = el }} className={`hc-pag ${i === atual ? 'on' : ''}`}
              role="group" aria-roledescription="slide" aria-label={`${i + 1} de ${total}: ${s.aba}`} aria-hidden={i !== atual} inert={i !== atual}
            >
              {s.conteudo}
            </div>
          ))}
        </div>
      </div>

      <div ref={barra} className="hc-ctl" onPointerEnter={() => setParado(true)} onPointerLeave={() => setParado(false)}>
        <div className="hc-ctl-in">
          <div className="hc-tabs" role="tablist" aria-label="Escolher slide">
            {slides.map((s, i) => (
              <button key={s.id + (i === atual ? atual : '')} type="button" role="tab" aria-selected={i === atual} aria-label={s.aba} title={s.aba} onClick={() => ir(i)}
                className={`hc-tab ${i === atual ? 'on' : ''} ${i < atual ? 'feito' : ''}`} style={{ '--dur': `${DURACAO}ms` } as CSSProperties}>
                <span className="hc-tab-ico"><s.icone /></span>
                <span className="hc-tab-txt">{s.aba}</span>
                <span className="hc-bar"><span className="hc-fill" /></span>
              </button>
            ))}
          </div>
          <div className="hc-arr">
            <button type="button" onClick={() => ir(atual - 1)} aria-label="Slide anterior"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => ir(atual + 1)} aria-label="Próximo slide"><ChevronRight className="size-5" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
