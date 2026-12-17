import { CalendarCheck, ClipboardCheck, Receipt, ScanFace, Sparkles, type LucideIcon } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { CmvScreen, DashboardScreen, MotoboysScreen, PontoScreen, TarefasScreen } from './screens'

type Slide = { device: 'phone' | 'screen'; label: string; title: string; Screen: ComponentType }

/** Alterna, de tempo em tempo, entre o celular na vertical e a tela na horizontal. */
const slides: Slide[] = [
  { device: 'screen', label: 'No computador', title: 'Painel do dia', Screen: DashboardScreen },
  { device: 'phone', label: 'No celular', title: 'Ponto pelo rosto', Screen: PontoScreen },
  { device: 'screen', label: 'No computador', title: 'CMV e preços', Screen: CmvScreen },
  { device: 'phone', label: 'No celular', title: 'Tarefas com foto', Screen: TarefasScreen },
  { device: 'screen', label: 'No computador', title: 'Motoboys da semana', Screen: MotoboysScreen },
]

const INTERVAL = 6000
const FADE = 650

/** Desenha a tela no tamanho real e encolhe para caber na moldura. */
function Scaled({ designWidth, top = 0, children }: { designWidth: number; top?: number; children: ReactNode }) {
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

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[9/18.5] h-full rounded-[2.6rem] bg-ink-950 p-[7px] shadow-[0_50px_80px_-30px_rgba(120,45,5,0.55)] ring-1 ring-black/30">
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-paper">
        <Scaled designWidth={390} top={30}>{children}</Scaled>
        <span className="absolute top-2.5 left-1/2 z-10 h-[20px] w-[78px] -translate-x-1/2 rounded-full bg-ink-950" />
      </div>
    </div>
  )
}

function Monitor({ children }: { children: ReactNode }) {
  // Largura = a menor entre a do palco e a que cabe na altura (16:10), para nunca cortar.
  return (
    <div className="flex flex-col items-center" style={{ width: 'min(100cqw, 780px, calc((100cqh - 26px) * 1.6))' }}>
      <div className="relative aspect-[16/10] w-full rounded-2xl bg-ink-950 p-[7px] shadow-[0_50px_80px_-30px_rgba(120,45,5,0.55)] ring-1 ring-black/30">
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-paper">
          <Scaled designWidth={960}>{children}</Scaled>
        </div>
      </div>
      <div className="h-3 w-[16%] bg-gradient-to-b from-ink-700 to-ink-800" />
      <div className="h-1.5 w-[30%] rounded-full bg-ink-800" />
    </div>
  )
}

/** Card de vidro, como os que flutuam ao lado do aparelho. */
function Glass({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-white/80 bg-white/70 p-2.5 shadow-[0_24px_50px_-28px_rgba(120,45,5,0.45)] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  )
}

function Stat({ icon: Icon, label, value, note, tone }: { icon: LucideIcon; label: string; value: string; note: string; tone: string }) {
  return (
    <div className="min-w-0 flex-1 rounded-2xl bg-white p-3 text-left shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-ink-500">{label}</p>
        <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${tone}`}><Icon className="size-4" /></span>
      </div>
      <p className="mt-1 text-xl font-bold tracking-tight text-ink-950">{value}</p>
      <p className="mt-1 text-[10px] text-ink-500">{note}</p>
    </div>
  )
}

function LeftCards() {
  return (
    <Glass className="flex w-full gap-2 sm:w-[300px]">
      <Stat icon={ScanFace} label="Presentes" value="12" note="Ponto pelo rosto" tone="bg-emerald-100 text-leaf-500" />
      <Stat icon={ClipboardCheck} label="Tarefas" value="38" note="Com foto e aprovação" tone="bg-orange-100 text-gold-500" />
    </Glass>
  )
}

function RightCard() {
  return (
    <Glass className="w-full sm:w-[310px]">
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-500"><Receipt className="size-5" /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bold text-ink-950">Boleto vence hoje</p>
          <p className="mt-0.5 text-xs text-ink-500">R$ 486,00 · Hortifruti</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-950 text-white"><CalendarCheck className="size-4" /></span>
      </div>
    </Glass>
  )
}

export function DeviceShowcase() {
  const [atual, setAtual] = useState(0)
  const [anterior, setAnterior] = useState<number | null>(null)
  const [pausado, setPausado] = useState(false)
  const reduzido = useRef(false)
  const limpar = useRef(0)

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

  const render = (i: number, classe: string) => {
    const { device, Screen } = slides[i]
    return (
      <div key={`${i}-${classe}`} aria-hidden={classe === 'device-out'} className={`absolute inset-0 flex items-center justify-center ${classe}`}>
        {device === 'phone' ? <Phone><Screen /></Phone> : <Monitor><Screen /></Monitor>}
      </div>
    )
  }
  const ativo = slides[atual]

  return (
    <section aria-label="O sistema no celular e no computador" className="relative overflow-hidden bg-white pt-16 pb-14 lg:pt-24 lg:pb-20">
      {/* brilho laranja de fundo */}
      <div className="pointer-events-none absolute inset-x-0 top-[38%] mx-auto h-[620px] max-w-5xl rounded-full bg-[radial-gradient(closest-side,rgba(243,148,22,0.28),rgba(218,97,22,0.10)_55%,transparent)] blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#ecd9c8] bg-white/80 py-1 pr-3.5 pl-1 text-sm font-medium text-ink-700 shadow-sm backdrop-blur">
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-gold-600"><Sparkles className="size-3" /> Novo</span>
          No celular, no tablet e no computador
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05] font-bold tracking-tight text-balance text-ink-950">
          <span className="text-gold-500">O restaurante inteiro</span> na tela que estiver à mão
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
          A equipe usa no celular, o gestor acompanha no computador. Os mesmos dados, na hora.
        </p>

        <div
          className="relative mx-auto mt-10 lg:mt-14"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <div className="relative mx-auto h-[380px] max-w-[780px] sm:h-[470px] lg:h-[520px]" style={{ containerType: 'size' }}>
            {anterior !== null && render(anterior, 'device-out')}
            {render(atual, 'device-in')}
          </div>
          {/* cards de vidro dos lados (telas grandes) */}
          <div className={`absolute top-[24%] left-0 z-10 hidden transition-all duration-700 xl:block ${ativo.device === 'phone' ? 'opacity-100' : 'pointer-events-none -translate-x-10 opacity-0'}`}><div className="float"><LeftCards /></div></div>
          <div className={`absolute top-[14%] right-0 z-10 hidden transition-all duration-700 xl:block ${ativo.device === 'phone' ? 'opacity-100' : 'pointer-events-none translate-x-10 opacity-0'}`}><div className="float-slow"><RightCard /></div></div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-ink-500" aria-live="polite">
            <span className="font-semibold text-gold-600">{ativo.label}</span> · <span className="font-semibold text-ink-900">{ativo.title}</span>
          </p>
          <div className="flex items-center gap-2" role="tablist" aria-label="Telas do sistema">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === atual}
                aria-label={`${s.label}: ${s.title}`}
                onClick={() => ir(i)}
                className="relative h-2 overflow-hidden rounded-full bg-[#e8dccf] transition-[width] duration-500"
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

        {/* em telas menores os cards ficam embaixo, sem cobrir o aparelho */}
        <div className="mx-auto mt-8 flex max-w-[640px] flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:justify-center xl:hidden">
          <LeftCards />
          <RightCard />
        </div>
      </div>
    </section>
  )
}
