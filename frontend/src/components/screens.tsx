// Réplicas das telas do sistema, com o mesmo visual do front (cores, cartões, badges).
// Todos os nomes e valores são DADOS DE EXEMPLO.
import { Banknote, BarChart3, Bell, CalendarClock, Camera, Check, ChevronRight, ClipboardList, Clock, IdCard, LayoutDashboard, Megaphone, QrCode, ScanFace, TrendingDown, TrendingUp, TriangleAlert } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { useInView, useTicker } from '../lib/motion'

export function Frame({ path, children, className = '' }: { path: string[]; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-[#ded3c8] bg-paper shadow-[0_30px_60px_-25px_rgba(60,25,5,0.35)] ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[#ded3c8] bg-white px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-ink-500">
          {path.map((p, i) => (
            <span key={p} className="flex items-center gap-1.5 truncate">
              {i > 0 && <ChevronRight className="size-3 shrink-0 text-ink-300" />}
              <span className={i === path.length - 1 ? 'font-semibold text-gold-500' : ''}>{p}</span>
            </span>
          ))}
        </div>
        <span className="shrink-0 rounded-md bg-paper-2 px-1.5 py-0.5 text-[10px] font-medium text-ink-500">exemplo</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

/* ---------------- Ponto: terminal facial ---------------- */
export function PontoScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useTicker(3, 2300, inView)
  const now = useClock()
  const hh = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const steps = ['Olhe de frente para a câmera', 'Agora vire o rosto devagar', 'Entrada registrada']
  return (
    <div ref={ref} className="@container"><div className="grid gap-4 @3xl:grid-cols-[1.25fr_1fr]">
      <Frame path={['Ponto', 'Terminal facial']}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Quem é você?</p>
            <p className="font-display text-3xl font-bold tabular-nums text-ink-900">{hh}</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-xl bg-gold-500 px-3 py-2 text-xs font-semibold text-white">
            <ScanFace className="size-4" /> Bater ponto
          </span>
        </div>
        <div className="relative mx-auto mt-4 aspect-[4/3] overflow-hidden rounded-2xl bg-[#1c120c]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#4a2a17,#1c120c_70%)]" />
          {/* silhueta */}
          <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full" aria-hidden>
            <g style={{ transform: step === 1 ? 'translateX(-10px) skewY(-3deg)' : 'none', transition: 'transform .8s ease', transformOrigin: '100px 75px' }}>
              <ellipse cx="100" cy="62" rx="26" ry="32" fill="#7a4a2c" />
              <path d="M52 150c4-34 24-46 48-46s44 12 48 46z" fill="#5e3720" />
            </g>
          </svg>
          {/* moldura oval */}
          <div
            className={`absolute left-1/2 top-[8%] h-[78%] w-[44%] -translate-x-1/2 rounded-[50%] border-[3px] transition-colors duration-500 ${
              step === 2 ? 'border-leaf-500' : 'border-gold-400'
            }`}
          />
          {step < 2 && <div className="scan-line absolute left-[28%] h-0.5 w-[44%] bg-gold-400/80 shadow-[0_0_12px_#f39416]" />}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-black/45 px-3 py-2 text-xs text-white backdrop-blur">
            <span className="flex items-center gap-2">
              <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${step === 2 ? 'bg-leaf-500' : 'bg-gold-500'}`}>
                {step === 2 ? <Check className="size-3" /> : step + 1}
              </span>
              {steps[step]}
            </span>
            <span className="text-white/60">{step === 2 ? '' : `Passo ${step + 1} de 2`}</span>
          </div>
        </div>
        <div className={`mt-3 flex items-center gap-3 rounded-xl border p-3 transition-all duration-500 ${step === 2 ? 'border-leaf-500/40 bg-[#d4efdc] opacity-100' : 'border-transparent opacity-0'}`}>
          <span className="grid size-9 place-items-center rounded-full bg-leaf-500 font-bold text-white">MS</span>
          <div className="text-sm">
            <p className="font-semibold text-ink-900">Maria Souza · Entrada</p>
            <p className="text-ink-500">Registrada às {hh} · próxima pessoa em 3s</p>
          </div>
        </div>
      </Frame>
      <Frame path={['Apuração']} className="self-start">
        <p className="text-xs font-medium text-ink-500">Maria Souza · Dezembro</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ['Dias trabalhados', '14'],
            ['Faltas', '0'],
            ['Atrasos', '1'],
            ['Saldo', '+02:15'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white p-3 shadow-card">
              <p className="text-[11px] text-ink-500">{k}</p>
              <p className={`text-lg font-bold tabular-nums ${k === 'Saldo' ? 'text-leaf-500' : k === 'Atrasos' ? 'text-red-600' : 'text-ink-900'}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1.5 text-xs">
          {[
            ['Seg 09', '07:58 – 16:02', 'trabalhou'],
            ['Ter 10', '08:12 – 16:20', 'atraso'],
            ['Qua 11', 'Folga', 'folga'],
            ['Qui 12', '07:55 – 16:40', 'trabalhou'],
          ].map(([d, h, t]) => (
            <div
              key={d}
              className={`flex justify-between rounded-lg border px-2.5 py-1.5 font-medium ${
                t === 'folga' ? 'border-blue-300 bg-blue-100 text-blue-800' : t === 'atraso' ? 'border-orange-300 bg-orange-100 text-orange-800' : 'border-emerald-300 bg-emerald-100 text-emerald-800'
              }`}
            >
              <span>{d}</span>
              <span className="tabular-nums">{h}</span>
            </div>
          ))}
        </div>
      </Frame>
    </div>
    </div>
  )
}

/* ---------------- Tarefas: kanban (réplica da tela real) ---------------- */
type Ticket = { id: number; t: string; desc: string; who: string; prio: 'Urgente' | 'Alta' | 'Média'; tag: string; prazo: string }
const kcols: { name: string; head: string; body: string; border: string; tickets: Ticket[]; total: number; stage: 0 | 1 | 2 }[] = [
  { name: 'Nova tarefa', head: 'bg-[#ffb9a3]', body: 'bg-[#ffe0d7]', border: 'border-[#f3a68f]', total: 5, stage: 0, tickets: [
    { id: 1612, t: 'Limpeza da coifa', desc: 'Remover gordura e higienizar os filtros removíveis.', who: 'João (Cozinha)', prio: 'Urgente', tag: 'Agendada', prazo: '16/12' },
    { id: 1608, t: 'Conferir validade da câmara fria', desc: 'Separar itens que vencem nesta semana.', who: 'Ana (Estoque)', prio: 'Alta', tag: 'Semanal', prazo: '16/12' },
  ] },
  { name: 'Em andamento', head: 'bg-[#f0cf6e]', body: 'bg-[#ffe9ad]', border: 'border-[#ecc458]', total: 2, stage: 1, tickets: [
    { id: 1601, t: 'Pedido de embalagens', desc: 'Fazer o pedido ao fornecedor pelas solicitações.', who: 'Carlos (Gerência)', prio: 'Média', tag: 'Semanal', prazo: '16/12' },
  ] },
  { name: 'Concluídas', head: 'bg-[#a8dcb7]', body: 'bg-[#d4efdc]', border: 'border-[#85c99a]', total: 64, stage: 2, tickets: [
    { id: 1594, t: 'Fechar caixa', desc: 'Conferir sangrias e tirar foto do relatório.', who: 'Maria (Caixa)', prio: 'Alta', tag: 'Recorrente', prazo: '15/12' },
  ] },
]
const prioCls = { Urgente: 'bg-red-100 text-red-700', Alta: 'bg-amber-100 text-amber-800', Média: 'bg-slate-100 text-slate-600' }

function TicketCard({ k, stage, hl }: { k: Ticket; stage: 0 | 1 | 2; hl: boolean }) {
  return (
    <div className={`rounded-2xl border border-white/80 bg-white p-3 shadow-sm transition duration-300 ${hl ? '-translate-y-1 ring-2 ring-gold-500/60' : ''}`}>
      <p className="text-[10px] font-bold text-gold-500">Ticket #{k.id}</p>
      <div className="mt-0.5 flex items-start justify-between gap-2">
        <p className="text-[13px] leading-snug font-bold text-ink-950">{k.t}</p>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${prioCls[k.prio]}`}>{k.prio}</span>
          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[8px] font-semibold text-gold-600">{k.tag}</span>
        </div>
      </div>
      <p className="mt-1.5 text-[10px] leading-snug text-ink-700">{k.desc}</p>
      <p className="mt-1 text-[10px] text-ink-500">{k.who}</p>
      <p className="mt-1 text-[10px] text-ink-700">Prazo: {k.prazo}/2026 · <Camera className="inline size-3" /> {stage === 2 ? '2/2' : stage === 1 ? '1/2' : '0/2'}</p>
      <div className="mt-2 flex gap-1.5 text-[10px] font-semibold">
        {stage === 0 && <span className="flex-1 rounded-lg bg-gold-500 py-1.5 text-center text-white">Iniciar →</span>}
        {stage > 0 && <span className="flex-1 rounded-lg border border-[#ded3c8] py-1.5 text-center text-ink-800">← Voltar</span>}
        {stage === 1 && <span className="flex-1 rounded-lg bg-gold-500 py-1.5 text-center text-white">Avançar ✓</span>}
        {stage === 2 && <span className="flex-1 rounded-lg bg-leaf-500 py-1.5 text-center text-white">✓ Finalizar</span>}
      </div>
    </div>
  )
}

export function TarefasScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const hl = useTicker(4, 1700, inView)
  let n = -1
  return (
    <div ref={ref} className={`@container ${inView ? 'is-in' : ''}`}>
      <Frame path={['Tickets', 'Tarefas']}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-lg font-bold text-ink-950">Tarefas</p>
            <p className="text-[10px] text-ink-500">Fluxo diário; recorrências configuradas na Agenda.</p>
          </div>
          <span className="shrink-0 rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white">+ Nova tarefa</span>
        </div>
        <div className="mt-3 grid gap-2.5 @xl:grid-cols-3">
          {kcols.map((c) => (
            <div key={c.name} className={`overflow-hidden rounded-2xl border ${c.border} ${c.body}`}>
              <div className={`flex items-center justify-between px-3 py-2 ${c.head}`}>
                <span className="text-xs font-bold text-ink-950">{c.name}</span>
                <span className="rounded-full bg-white/80 px-2 text-[10px] font-bold text-ink-900">{c.total}</span>
              </div>
              <div className="space-y-2 p-2">
                {c.tickets.map((k) => {
                  n++
                  return <TicketCard key={k.id} k={k} stage={c.stage} hl={hl === n} />
                })}
              </div>
            </div>
          ))}
        </div>
      </Frame>
      <div className="mt-4"><RankingScreen inView={inView} /></div>
    </div>
  )
}

function Avatar({ size = 'size-10' }: { size?: string }) {
  return (
    <span className={`grid ${size} place-items-center rounded-full bg-slate-200 text-slate-400`}>
      <svg viewBox="0 0 24 24" className="size-3/5" fill="currentColor"><circle cx="12" cy="8" r="4.5" /><path d="M3 21c1-5 5-7 9-7s8 2 9 7z" /></svg>
    </span>
  )
}

function RankingScreen({ inView }: { inView: boolean }) {
  const pod = [
    { n: 'Bruno Costa', p: 1840, pos: '2º', h: 'h-14', cls: 'bg-gradient-to-r from-slate-100 to-slate-300 text-slate-600' },
    { n: 'Juliana Reis', p: 2215, pos: '1º', h: 'h-20', cls: 'bg-gradient-to-r from-amber-100 to-amber-300 text-amber-800' },
    { n: 'Paulo Mendes', p: 1390, pos: '3º', h: 'h-10', cls: 'bg-gradient-to-r from-orange-100 to-orange-300 text-orange-800' },
  ]
  const rows = [['Renata Alves', 81, 1120, 70], ['Diego Rocha', 69, 980, 61], ['Camila Prado', 54, 760, 47]] as const
  return (
    <Frame path={['Início', 'Ranking']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-lg font-bold text-ink-950">Ranking de colaboradores</p>
        <div className="flex rounded-xl border border-[#ded3c8] bg-white p-1 text-[10px] font-semibold">
          {['Hoje', 'Semana', 'Mês', 'Ano'].map((l) => <span key={l} className={`rounded-lg px-2.5 py-1 ${l === 'Mês' ? 'bg-ink-950 text-white' : 'text-ink-700'}`}>{l}</span>)}
        </div>
      </div>
      <div className="mt-3 rounded-2xl border border-[#ded3c8] bg-white p-3">
        <p className="text-sm font-bold text-ink-900">Pódio atual</p>
        <div className="mt-2 grid grid-cols-3 items-end">
          {pod.map((x, i) => (
            <div key={x.n} className="flex flex-col items-center text-center">
              {i === 1 && <span className="text-amber-500">♛</span>}
              <Avatar size={i === 1 ? 'size-12' : 'size-10'} />
              <p className="mt-1 text-[11px] leading-tight font-bold text-ink-900">{x.n}</p>
              <p className="my-1 rounded-full bg-orange-50 px-2 text-[9px] text-gold-600">{x.p} pontos</p>
              <div className={`grow-y grid w-full place-items-center rounded-t-[50%_30%] text-xl font-bold ${x.h} ${x.cls}`} style={{ animationDelay: `${i * 0.15}s` }}>{x.pos}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-[#ded3c8] bg-white text-[11px]">
        <div className="grid grid-cols-[1.5rem_1fr_3rem_4rem] @md:grid-cols-[2rem_1fr_3.5rem_4rem_5rem] gap-2 bg-paper-2/70 px-3 py-2 font-semibold uppercase text-ink-500">
          <span>Pos.</span><span>Colaborador</span><span>Tarefas</span><span>Pontos</span><span className="hidden @md:block">Desemp.</span>
        </div>
        {rows.map(([n, t, p, w], i) => (
          <div key={n} className="grid grid-cols-[1.5rem_1fr_3rem_4rem] @md:grid-cols-[2rem_1fr_3.5rem_4rem_5rem] items-center gap-2 border-t border-[#ded3c8] px-3 py-2">
            <span>{i + 4}</span>
            <span className="flex min-w-0 items-center gap-1.5 font-semibold text-ink-900"><Avatar size="size-6" /><span className="truncate">{n}</span></span>
            <span className="tabular-nums">{t}</span>
            <span className="tabular-nums">{p} pts</span>
            <span className="hidden h-2 bg-slate-400 @md:block"><span className="block h-full bg-green-700 transition-[width] duration-1000" style={{ width: inView ? `${w}%` : 0 }} /></span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- CMV: nota por foto + variação ---------------- */
const nota = [
  ['Filé mignon kg', 'R$ 64,90', 'R$ 69,90', 7.7],
  ['Óleo de soja 900ml', 'R$ 7,49', 'R$ 7,29', -2.7],
  ['Queijo muçarela kg', 'R$ 32,00', 'R$ 35,40', 10.6],
  ['Arroz tipo 1 5kg', 'R$ 26,90', 'R$ 26,90', 0],
  ['Tomate kg', 'R$ 6,80', 'R$ 5,90', -13.2],
] as const

const fornecedores = [
  [['Frigorífico Bom Corte', 6.1], ['Laticínios Serra', 4.2], ['Hortifruti Central', -8.4], ['Distribuidora Grãos', -1.3]],
  [['Frigorífico Bom Corte', 3.2], ['Laticínios Serra', 10.6], ['Hortifruti Central', -13.2], ['Distribuidora Grãos', 0.8]],
  [['Frigorífico Bom Corte', 9.4], ['Laticínios Serra', 7.1], ['Hortifruti Central', -4.9], ['Distribuidora Grãos', 2.6]],
] as const

export function CmvScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const period = useTicker(3, 2600, inView)
  return (
    <div ref={ref} className="@container"><div className="grid gap-4 @3xl:grid-cols-[1.35fr_1fr]">
      <Frame path={['CMV', 'Lançar nota']}>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-ink-900">Nota lida pela foto</p>
            <p className="text-xs text-ink-500">Atacadista Exemplo · 5 itens</p>
          </div>
          <span className="flex items-center gap-1 rounded-xl bg-orange-100 px-2.5 py-1.5 text-xs font-semibold text-gold-500">
            <Camera className="size-3.5" /> Foto
          </span>
        </div>
        <div className="overflow-hidden rounded-xl border border-[#ded3c8] bg-white text-xs">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_.9fr] bg-paper-2/70 px-3 py-2 font-semibold uppercase tracking-wide text-ink-500">
            <span>Produto</span>
            <span>Antes</span>
            <span>Agora</span>
            <span className="text-right">Var.</span>
          </div>
          {nota.map(([p, a, b, v], i) => (
            <div
              key={p}
              className="grid grid-cols-[1.6fr_1fr_1fr_.9fr] items-center border-t border-[#ded3c8] px-3 py-2 transition-all duration-500"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-12px)', transitionDelay: `${i * 0.12 + 0.2}s` }}
            >
              <span className="truncate font-medium text-ink-900">{p}</span>
              <span className="tabular-nums text-ink-500">{a}</span>
              <span className="tabular-nums font-semibold text-ink-900">{b}</span>
              <span
                className={`ml-auto flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-bold tabular-nums ${
                  v > 0 ? 'bg-red-100 text-red-700' : v < 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-paper-2 text-ink-500'
                }`}
              >
                {v > 0 ? <TrendingUp className="size-3" /> : v < 0 ? <TrendingDown className="size-3" /> : null}
                {v > 0 ? '+' : ''}
                {v.toFixed(1).replace('.', ',')}%
              </span>
            </div>
          ))}
        </div>
      </Frame>
      <Frame path={['Variação de preços']} className="self-start">
        <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-paper-2 p-1 text-center text-xs font-semibold">
          {['Hoje', '7 dias', '30 dias'].map((l, i) => (
            <span key={l} className={`rounded-lg py-1.5 transition-colors ${period === i ? 'bg-white text-gold-500 shadow-sm' : 'text-ink-500'}`}>
              {l}
            </span>
          ))}
        </div>
        <div className="space-y-2.5">
          {fornecedores[period].map(([n, v]) => (
            <div key={n}>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink-800">{n}</span>
                <span className={`font-bold tabular-nums ${v > 0 ? 'text-red-600' : 'text-leaf-500'}`}>
                  {v > 0 ? '+' : ''}
                  {v.toFixed(1).replace('.', ',')}%
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-paper-2">
                <div
                  className={`h-full rounded-full transition-[width] duration-700 ${v > 0 ? 'bg-red-500' : 'bg-leaf-500'}`}
                  style={{ width: `${Math.min(100, Math.abs(v) * 7)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    </div>
    </div>
  )
}

/* ---------------- Financeiro: boleto por foto, PIX, DRE ---------------- */
function PseudoQr() {
  // padrão fixo que lembra um QR Code (ilustrativo, não é um PIX válido)
  const n = 21
  const cells: [number, number][] = []
  let seed = 7
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
      seed = (seed * 9301 + 49297) % 233280
      if (!finder && seed / 233280 > 0.52) cells.push([x, y])
    }
  const finder = (x: number, y: number) => (
    <g key={`${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#0e1f3a" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0e1f3a" />
    </g>
  )
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-full" aria-label="QR Code ilustrativo">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0e1f3a" />
      ))}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  )
}

export function FinanceiroScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const phase = useTicker(2, 2600, inView)
  const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2]
  return (
    <div ref={ref} className="@container"><div className={`grid gap-4 @2xl:grid-cols-2 ${inView ? 'is-in' : ''}`}>
      <Frame path={['Boletos', 'Ler pela câmera']}>
        <div className="relative overflow-hidden rounded-xl bg-[#1c120c] p-4">
          <div className="flex h-16 items-stretch justify-center gap-[2px] rounded-md bg-white p-2">
            {bars.map((w, i) => (
              <span key={i} className="bg-ink-900" style={{ width: w * 2 }} />
            ))}
          </div>
          {phase === 0 && <div className="scan-line absolute inset-x-4 h-0.5 bg-red-500 shadow-[0_0_10px_red]" />}
          <p className="mt-2 text-center text-[11px] text-white/70">{phase === 0 ? 'Aponte para o código de barras…' : 'Código lido'}</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {[
            ['Valor', 'R$ 1.248,90'],
            ['Vencimento', '20/12'],
          ].map(([k, v]) => (
            <div key={k} className={`rounded-xl border bg-white p-2.5 transition-all duration-500 ${phase === 1 ? 'border-leaf-500/50' : 'border-[#ded3c8]'}`}>
              <p className="text-[11px] text-ink-500">{k}</p>
              <p className={`font-bold tabular-nums transition-colors ${phase === 1 ? 'text-ink-900' : 'text-ink-300'}`}>{phase === 1 ? v : '—'}</p>
            </div>
          ))}
        </div>
      </Frame>
      <div className="grid gap-4">
        <Frame path={['PIX']}>
          <div className="flex items-center gap-4">
            <div className="size-24 shrink-0 rounded-lg border border-[#ded3c8] p-1">
              <PseudoQr />
            </div>
            <div className="text-sm">
              <p className="flex items-center gap-1.5 font-semibold text-ink-900">
                <QrCode className="size-4 text-gold-500" /> QR Code gerado
              </p>
              <p className="mt-1 text-ink-500">Hortifruti Central</p>
              <p className="font-bold tabular-nums text-ink-900">R$ 486,00</p>
            </div>
          </div>
        </Frame>
        <Frame path={['Financeiro', 'DRE']}>
          <div className="space-y-1.5 text-sm">
            {[
              ['Receita', 'R$ 142.300', 100, 'bg-leaf-500'],
              ['CMV', 'R$ 46.900', 33, 'bg-gold-500'],
              ['Despesas', 'R$ 58.100', 41, 'bg-ink-500'],
              ['Resultado', 'R$ 37.300', 26, 'bg-ink-900'],
            ].map(([k, v, w, c], i) => (
              <div key={k as string} className="grid grid-cols-[5.5rem_1fr_5.5rem] items-center gap-2">
                <span className={k === 'Resultado' ? 'font-bold text-ink-900' : 'text-ink-700'}>{k}</span>
                <span className="h-2 overflow-hidden rounded-full bg-paper-2">
                  <span className={`grow-x block h-full rounded-full ${c}`} style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }} />
                </span>
                <span className="text-right font-semibold tabular-nums text-ink-900">{v}</span>
              </div>
            ))}
          </div>
        </Frame>
      </div>
    </div>
    </div>
  )
}

/* ---------------- Motoboys e diaristas (réplica das telas reais) ---------------- */
type Dia = 'T' | 'F' | 'P'
const stCls: Record<Dia, string> = {
  T: 'border-green-300 bg-green-100 text-green-800',
  F: 'border-slate-300 bg-slate-100 text-slate-700',
  P: 'border-orange-300 bg-orange-100 text-orange-800',
}
const stTxt: Record<Dia, string> = { T: 'TRABALHOU', F: 'FOLGA', P: 'PENDENTE' }
const motos: { n: string; d: [Dia, string?][] }[] = [
  { n: 'Rafael Lima', d: [['T', '92,50'], ['F'], ['T', ''], ['P'], ['P']] },
  { n: 'Diego Martins', d: [['T', '84,00'], ['T', '97,00'], ['T', ''], ['P'], ['P']] },
  { n: 'Lucas Ferreira', d: [['F'], ['T', ''], ['T', ''], ['P'], ['P']] },
]

function DiaCell({ st, frete }: { st: Dia; frete?: string }) {
  return (
    <div className="space-y-1">
      <span className={`flex items-center justify-between rounded-lg border-2 px-2 py-1 text-[9px] font-bold ${stCls[st]}`}>{stTxt[st]} <span>▾</span></span>
      {st === 'T' && (
        <>
          <span className={`block rounded-lg border-2 border-[#ded3c8] bg-white px-2 py-1 text-[10px] ${frete ? 'font-bold text-ink-900' : 'text-ink-300'}`}>{frete || 'Adicionar frete'}</span>
          <span className="block text-[8px] font-semibold text-green-700">+ R$ 45,00 diária</span>
          <span className="block rounded-md border border-orange-300 bg-orange-50 py-0.5 text-center text-[8px] font-bold text-gold-600">$ Pagar dia</span>
        </>
      )}
    </div>
  )
}

export function MotoboysScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className="relative space-y-4">
      <Frame path={['Motoboys', 'Semana']}>
        <div className="overflow-x-auto rounded-2xl border border-[#ded3c8] bg-white">
          <table className="w-full min-w-[560px] text-xs">
            <thead>
              <tr className="bg-paper-2/70 text-left text-[10px] uppercase tracking-wide text-ink-500">
                {['Motoboy', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map((h) => <th key={h} className="px-2.5 py-2 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {motos.map((m, i) => (
                <tr key={m.n} className={`border-t border-[#ded3c8] align-middle transition-opacity duration-500 ${i === 2 ? 'bg-orange-50/60' : ''}`} style={{ opacity: inView ? 1 : 0, transitionDelay: `${i * 0.12}s` }}>
                  <td className="px-2.5 py-2.5">
                    <p className="font-bold text-ink-900">{m.n}</p>
                    <p className="text-[9px] text-ink-500">Diária: R$ 45,00</p>
                  </td>
                  {m.d.map(([st, f], k) => <td key={k} className="w-[17%] px-1.5 py-2.5"><DiaCell st={st} frete={f} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Frame>
      <Frame path={['Diaristas', 'Escala do dia']}>
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-2.5">
          <p className="text-[10px] text-ink-700">Data da escala</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-bold text-ink-900">16/12/2026</span>
            <span className="flex gap-1 text-[9px] font-semibold">
              <span className="rounded-full border border-red-200 bg-white px-2 py-0.5 text-red-700">15/12 · 4</span>
              <span className="rounded-full border border-red-300 bg-red-100 px-2 py-0.5 text-red-700">16/12 · 1</span>
            </span>
          </div>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-[11px]">
          <div className="grid min-w-[420px] grid-cols-[1.4fr_.8fr_.8fr_1.5fr] gap-2 bg-paper-2/70 px-3 py-2 text-[10px] font-semibold uppercase text-ink-500">
            <span>Nome</span><span>Valor</span><span>Pagamento</span><span>Ações</span>
          </div>
          {[['Fernanda Souza', 'R$ 100,00', 'Pendente'], ['Roberto Dias', 'R$ 120,00', 'Pago']].map(([n, v, st]) => (
            <div key={n} className="grid min-w-[420px] grid-cols-[1.4fr_.8fr_.8fr_1.5fr] items-center gap-2 border-t border-[#ded3c8] px-3 py-2">
              <span className="font-bold text-ink-900">{n}</span>
              <span className="tabular-nums">{v}</span>
              <span><span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${st === 'Pago' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>{st}</span></span>
              <span className="flex gap-1 text-[9px] font-semibold">
                <span className="rounded-lg border border-[#ded3c8] px-2 py-1">✓ Pagar</span>
                <span className="rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-red-700">Desvincular</span>
              </span>
            </div>
          ))}
        </div>
      </Frame>
      <div
        className={`absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-[#f3c8aa] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(111,48,11,.24)] transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`}
        style={{ transitionDelay: '.9s' }}
      >
        <span className="pulse-ring grid size-9 place-items-center rounded-full bg-orange-100 text-gold-500"><Bell className="size-4" /></span>
        <div className="text-xs">
          <p className="font-bold text-ink-900">Pagamentos pendentes</p>
          <p className="text-ink-500">Fechamento do fim de semana</p>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Visão geral (réplica da tela real) ---------------- */
export function DashboardScreen() {
  const [ref, inView] = useInView<HTMLDivElement>(0.1)
  const p = useTicker(3, 3200, inView)
  const pagos = 'M0,150 C40,110 60,70 100,70 L190,70 C220,70 230,25 260,25 L320,25'
  const pend = 'M0,150 C30,135 60,132 100,132 L160,132 C190,132 200,40 240,32 L320,30'
  const venc = 'M0,150 L320,150'
  const cards = [
    [BarChart3, 'Valores pagos', 'R$ 18.420,30'],
    [QrCode, 'PIX pendentes', 'R$ 6.310,00'],
    [Banknote, 'Boletos pendentes', 'R$ 12.880,45'],
    [TriangleAlert, 'Boletos vencidos', 'R$ 2.140,90'],
    [ClipboardList, 'Tarefas a fazer', '38'],
    [CalendarClock, 'Agendas ativas', '12'],
  ] as const
  return (
    <div ref={ref} className={`@container ${inView ? 'is-in' : ''}`}>
      <div className="relative overflow-hidden rounded-2xl border border-[#ded3c8] bg-paper text-left shadow-[0_30px_60px_-25px_rgba(60,25,5,0.35)]">
        <div className="flex items-center justify-between border-b border-[#ded3c8] bg-white px-4 py-2.5">
          <span className="text-sm font-bold text-gold-500">ERP Divino</span>
          <span className="rounded-md bg-paper-2 px-1.5 py-0.5 text-[10px] font-medium text-ink-500">exemplo</span>
        </div>
        <div className="p-4 pb-20 sm:p-5 sm:pb-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] text-ink-500">Início › <b className="text-ink-900">Visão geral</b></p>
              <p className="text-2xl font-bold text-ink-950">Visão geral</p>
            </div>
            <div className="flex rounded-xl border border-[#ded3c8] bg-white p-1 text-xs font-semibold">
              {['Hoje', '7 dias', '30 dias'].map((l, i) => (
                <span key={l} className={`rounded-lg px-3 py-1.5 transition-colors ${p === i ? 'bg-ink-950 text-white' : 'text-ink-700'}`}>{l}</span>
              ))}
            </div>
          </div>
          <div className="mt-4 grid gap-3 @2xl:grid-cols-[1.5fr_1fr]">
            <div className="rounded-2xl bg-[linear-gradient(160deg,#1b2440,#0a1a3a)] p-4 text-white">
              <p className="text-xs text-white/70">Valores pagos no período</p>
              <p className="text-2xl font-bold tabular-nums">R$ 18.420,30</p>
              <div className="mt-1 flex flex-wrap gap-x-3 text-[10px] font-semibold">
                <span className="text-emerald-300">● Pagos</span><span className="text-amber-300">● Pendentes</span><span className="text-rose-400">● Vencidos</span>
              </div>
              <svg viewBox="0 0 320 160" className="mt-2 h-32 w-full" preserveAspectRatio="none">
                {[40, 80, 120].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,.08)" strokeDasharray="3 4" />)}
                <path d={pagos + ' L320,160 L0,160Z'} fill="rgba(45,212,150,.15)" />
                {[[pagos, '#34d399'], [pend, '#fbbf24'], [venc, '#fb7185']].map(([d, c]) => (
                  <path key={c} d={d} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" pathLength={1}
                    style={{ strokeDasharray: 1, strokeDashoffset: inView ? 0 : 1, transition: 'stroke-dashoffset 1.6s ease' }} />
                ))}
              </svg>
            </div>
            <div className="rounded-2xl border border-[#ded3c8] bg-white p-4">
              <p className="text-sm font-bold text-ink-900">Situação dos boletos e PIX</p>
              <div className="relative mx-auto my-2 size-32">
                <svg viewBox="0 0 42 42" className="-rotate-90">
                  {[[45, 0, '#22c55e'], [25, 47, '#f59e0b'], [18, 74, '#3b82f6'], [6, 94, '#f43f5e']].map(([len, off, c]) => (
                    <circle key={c} cx="21" cy="21" r="15.9" fill="none" stroke={c as string} strokeWidth="4.5" strokeLinecap="round"
                      strokeDasharray={`${inView ? len : 0} 100`} strokeDashoffset={-(off as number)} style={{ transition: 'stroke-dasharray 1.2s ease' }} />
                  ))}
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center"><div><p className="text-sm font-bold text-ink-900">R$ 39,7 mil</p><p className="text-[9px] text-ink-500">no total</p></div></div>
              </div>
              <div className="space-y-1 text-[11px]">
                {[['#22c55e', 'Pagos', 'R$ 18.420'], ['#f59e0b', 'Pendentes', 'R$ 12.880'], ['#3b82f6', 'PIX pendentes', 'R$ 6.310'], ['#f43f5e', 'Vencidos', 'R$ 2.140']].map(([c, k, v]) => (
                  <div key={k} className="flex justify-between"><span className="flex items-center gap-1.5 text-ink-700"><span className="size-2 rounded-full" style={{ background: c }} />{k}</span><b className="tabular-nums text-ink-900">{v}</b></div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 @md:grid-cols-2 @2xl:grid-cols-3">
            {cards.map(([Icon, k, v]) => (
              <div key={k} className="flex items-center gap-3 rounded-2xl border border-[#ded3c8] bg-white p-3 shadow-card">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-100 text-gold-500"><Icon className="size-5" /></span>
                <div className="min-w-0"><p className="truncate text-[11px] text-ink-500">{k}</p><p className="truncate text-base font-bold tabular-nums text-ink-950">{v}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-3 mx-auto flex w-fit gap-5 rounded-full border border-[#ded3c8] bg-white/95 px-5 py-2 text-[10px] font-semibold text-ink-700 shadow-card">
          {[[LayoutDashboard, 'Início'], [Megaphone, 'Mural'], [Clock, 'Meu ponto'], [IdCard, 'Funcionários']].map(([I, l], i) => {
            const Ic = I as typeof Clock
            return <span key={l as string} className={`flex flex-col items-center gap-0.5 ${i === 0 ? 'text-gold-500' : ''}`}><Ic className="size-4" />{l as string}</span>
          })}
        </div>
      </div>
    </div>
  )
}

export const screens = {
  ponto: PontoScreen,
  tarefas: TarefasScreen,
  cmv: CmvScreen,
  financeiro: FinanceiroScreen,
  motoboys: MotoboysScreen,
}
