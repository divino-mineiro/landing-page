import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { DashboardScreen, CmvScreen, PontoScreen, TarefasScreen } from './screens'

type Slide = {
  device: 'phone' | 'screen'
  label: string
  title: string
  text: string
  Screen: ComponentType
}

/** Alterna, de tempo em tempo, entre o celular na vertical e a tela na horizontal. */
const slides: Slide[] = [
  { device: 'screen', label: 'No computador', title: 'O painel do dia, de uma vez só', text: 'Vendas, contas e equipe na mesma tela, para decidir sem abrir planilha.', Screen: DashboardScreen },
  { device: 'phone', label: 'No celular', title: 'Ponto da equipe na palma da mão', text: 'Cada funcionário bate o ponto e você acompanha de onde estiver.', Screen: PontoScreen },
  { device: 'screen', label: 'No computador', title: 'CMV: quanto custa cada prato', text: 'Lance a nota e veja na hora o preço dos insumos mudar.', Screen: CmvScreen },
  { device: 'phone', label: 'No celular', title: 'Tarefas da rotina, sem papel', text: 'A equipe vê o que fazer e marca como feito.', Screen: TarefasScreen },
]

const INTERVAL = 6000
const FADE = 650

/** Mostra a tela em tamanho de computador (ou de celular) e encolhe para caber na moldura. */
function Scaled({ designWidth, top = 0, children }: { designWidth: number; top?: number; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const medir = () => setScale(el.clientWidth / designWidth)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [designWidth])
  return (
    <div ref={box} className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top }}>
      <div style={{ width: designWidth, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="pointer-events-none select-none">
        {children}
      </div>
    </div>
  )
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full aspect-[9/18.5] rounded-[2.4rem] bg-ink-950 p-[7px] shadow-[0_40px_70px_-25px_rgba(60,25,5,0.55)] ring-1 ring-black/30">
      <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-paper">
        <Scaled designWidth={400} top={26}>{children}</Scaled>
        <span className="absolute top-2 left-1/2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-ink-950" />
      </div>
    </div>
  )
}

function Monitor({ children }: { children: React.ReactNode }) {
  // Largura = a menor entre a do palco e a que cabe na altura (proporção 16:10), para nunca cortar.
  return (
    <div className="flex flex-col items-center" style={{ width: 'min(100cqw, calc((100cqh - 28px) * 1.6))' }}>
      <div className="relative w-full aspect-[16/10] rounded-2xl bg-ink-950 p-[7px] shadow-[0_40px_70px_-25px_rgba(60,25,5,0.55)] ring-1 ring-black/30">
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-paper">
          <Scaled designWidth={1100}>{children}</Scaled>
        </div>
      </div>
      <div className="h-3 w-[18%] bg-gradient-to-b from-ink-700 to-ink-800" />
      <div className="h-1.5 w-[34%] rounded-full bg-ink-800" />
    </div>
  )
}

export function DeviceShowcase() {
  const [atual, setAtual] = useState(0)
  const [anterior, setAnterior] = useState<number | null>(null)
  const [pausado, setPausado] = useState(false)
  const reduzido = useRef(false)
  const limpar = useRef<number>(0)

  useEffect(() => {
    reduzido.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const ir = useCallback((n: number) => {
    setAtual((cur) => {
      if (n === cur) return cur
      setAnterior(cur)
      window.clearTimeout(limpar.current)
      limpar.current = window.setTimeout(() => setAnterior(null), FADE)
      return n
    })
  }, [])

  useEffect(() => {
    if (pausado || reduzido.current) return
    const id = window.setTimeout(() => ir((atual + 1) % slides.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [atual, pausado, ir])
  useEffect(() => () => window.clearTimeout(limpar.current), [])

  const ativo = slides[atual]
  const render = (i: number, classe: string) => {
    const { device, Screen } = slides[i]
    return (
      <div key={`${i}-${classe}`} aria-hidden={classe === 'device-out'} className={`absolute inset-0 flex items-center justify-center ${classe}`}>
        {device === 'phone' ? <Phone><Screen /></Phone> : <Monitor><Screen /></Monitor>}
      </div>
    )
  }

  return (
    <section aria-label="O sistema no celular e no computador" className="bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="grid overflow-hidden rounded-3xl border border-[#ded3c8] bg-paper shadow-[0_30px_60px_-30px_rgba(60,25,5,0.25)] lg:grid-cols-[0.85fr_1.4fr]"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onFocus={() => setPausado(true)}
          onBlur={() => setPausado(false)}
        >
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
            <p key={ativo.label} className="device-text inline-flex w-fit items-center rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-gold-600">{ativo.label}</p>
            <h2 key={ativo.title} className="device-text text-2xl leading-tight font-bold tracking-tight text-balance text-ink-950 sm:text-3xl" aria-live="polite">{ativo.title}</h2>
            <p key={ativo.text} className="device-text max-w-md leading-relaxed text-ink-700">{ativo.text}</p>
            <div className="mt-2 flex items-center gap-2" role="tablist" aria-label="Telas do sistema">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={i === atual}
                  aria-label={`${s.label}: ${s.title}`}
                  onClick={() => ir(i)}
                  className="relative h-2 overflow-hidden rounded-full bg-[#ded3c8] transition-[width] duration-500"
                  style={{ width: i === atual ? 44 : 14 }}
                >
                  {i === atual && (
                    <span
                      key={`${atual}-${pausado}`}
                      className="device-progress absolute inset-0 origin-left rounded-full bg-gold-500"
                      style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: pausado ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-[340px] bg-[radial-gradient(circle_at_70%_30%,#fde8d6,transparent_60%)] p-5 sm:h-[420px] lg:h-[470px]">
            <div className="relative h-full w-full" style={{ containerType: 'size' }}>
              {anterior !== null && render(anterior, 'device-out')}
              {render(atual, 'device-in')}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
