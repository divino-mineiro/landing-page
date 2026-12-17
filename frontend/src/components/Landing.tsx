// Landing 2.0 — o ERP Divino como o gerente digital da empresa.
// Estilo: gradiente laranja → azul-marinho, ondas e formas orgânicas, cards suaves.
import {
  AlarmClock, ArrowRight, Bell, Bike, Boxes, Building2, CalendarCheck2, Camera, ChartNoAxesCombined, Check,
  ClipboardCheck, Croissant, Dumbbell, Eye, Mail, MessageCircle, Plus, Receipt, ScanFace,
  ShieldCheck, ShoppingBasket, Sparkles, Stethoscope, Store, Trophy, TrendingUp, UtensilsCrossed, Wallet, Wrench, X,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { brand, faq } from '../content'
import { DashboardScreen, screens } from './screens'

const mail = (subject = 'Quero conhecer o ERP Divino') =>
  `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)}`

/* ---------- peças de design ---------- */
function Pill({ href, children, light = false, className = '' }: { href: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wide transition-[transform,background-color,box-shadow] active:scale-[0.97] ${
        light ? 'border-2 border-white/70 text-white hover:bg-white/10' : 'bg-gold-500 text-white shadow-[0_10px_25px_-8px_rgba(218,97,22,.7)] hover:bg-[#c75512]'
      } ${className}`}
    >
      {children}
    </a>
  )
}

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-gold-400' : 'text-gold-500'}`}>{children}</p>
}

function Title({ kicker, title, text, light = false }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Kicker light={light}>{kicker}</Kicker>
      <h2 className={`mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl ${light ? 'text-white' : 'text-ink-950'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed text-pretty ${light ? 'text-white/75' : 'text-ink-700'}`}>{text}</p>}
    </div>
  )
}

/** Forma orgânica com o gradiente da marca. */
function Blob({ className = '', variant = 0 }: { className?: string; variant?: 0 | 1 | 2 }) {
  const d = [
    'M421 63c62 52 92 151 66 238s-109 162-205 175S82 437 37 352-3 152 64 84 359 11 421 63Z',
    'M439 96c48 78 54 186-4 262s-180 120-271 92S2 342 4 246 64 70 158 28s233-10 281 68Z',
    'M410 52c74 49 102 160 63 249S332 462 231 470 41 416 13 320 31 109 115 52s221-49 295 0Z',
  ][variant]
  const id = `bg${variant}`
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f39416" />
          <stop offset=".55" stopColor="#da6116" />
          <stop offset="1" stopColor="#0e1f3a" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
    </svg>
  )
}

function Wave({ className = '', fill = '#ffffff', flip = false }: { className?: string; fill?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-16 w-full sm:h-24 ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden>
      <path d="M0 64c160 46 320 62 480 34S800-2 960 10s320 70 480 56v54H0Z" fill={fill} />
    </svg>
  )
}

/* ---------- 1. Abertura ---------- */
const avisos: { icon: LucideIcon; tone: string; t: string; d: string }[] = [
  { icon: ScanFace, tone: 'bg-emerald-100 text-emerald-700', t: 'Ponto: todos chegaram', d: '12 de 12 · 1 atraso de 8 min' },
  { icon: Camera, tone: 'bg-orange-100 text-gold-600', t: 'Limpeza da coifa concluída', d: '2 fotos enviadas · aguardando você' },
  { icon: TrendingUp, tone: 'bg-red-100 text-red-700', t: 'Fornecedor aumentou 10,6%', d: 'Queijo muçarela na última nota' },
  { icon: Wallet, tone: 'bg-amber-100 text-amber-800', t: 'Boleto vence amanhã', d: 'R$ 1.248,90 · Hortifruti' },
]

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-[linear-gradient(125deg,#0e1f3a_0%,#3a2a3c_38%,#b8500f_75%,#f39416_100%)] pt-28 text-white md:pt-32">
      <div className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,180,90,.35),transparent_65%)]" />
      <div className="pointer-events-none absolute bottom-10 -left-32 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(243,148,22,.25),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            <Sparkles className="size-3.5 text-gold-400" /> Seu gerente digital
          </span>
          <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            O gerente que sua empresa precisava. <span className="text-gold-400">E que nunca tira folga.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            O {brand.name} distribui as tarefas, confere com foto, controla o ponto, vigia os gastos e te avisa quando algo sai do trilho. A empresa funciona mesmo quando você não está lá.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href={mail()}>Quero conhecer <ArrowRight className="size-4" /></Pill>
            <Pill href="#como-funciona" light>Como ele trabalha</Pill>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <Mail className="size-4" /> {brand.email}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <Blob variant={0} className="absolute -inset-6 size-[calc(100%+3rem)] opacity-90" />
          <div className="relative rounded-[2rem] border border-white/20 bg-white p-5 text-ink-900 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
            <div className="flex items-center gap-3">
              <img src="/divino-assistente-azul.png" alt="" width="44" height="44" className="size-11 object-contain" />
              <div>
                <p className="text-sm font-bold">Bom dia! Aqui está o resumo de hoje.</p>
                <p className="text-xs text-ink-500">Seu gerente digital · 07:30</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5">
              {avisos.map((a) => (
                <li key={a.t} className="flex items-center gap-3 rounded-2xl bg-paper px-3 py-2.5">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${a.tone}`}><a.icon className="size-4.5" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{a.t}</p>
                    <p className="truncate text-xs text-ink-500">{a.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-right text-[10px] text-ink-300">exemplo ilustrativo</p>
          </div>
        </div>
      </div>
      <Wave />
    </section>
  )
}

/* ---------- 2. Como ele trabalha ---------- */
const pilares = [
  { icon: ClipboardCheck, t: 'Passa o serviço', d: 'As tarefas certas chegam no celular de cada pessoa, na hora certa, todos os dias.' },
  { icon: Eye, t: 'Cobra e confere', d: 'A tarefa só termina com foto. Ponto pelo rosto. Nada fica no "eu fiz".' },
  { icon: Bell, t: 'Te mantém informado', d: 'Preço que subiu, boleto vencendo, pagamento pendente: você fica sabendo antes de virar problema.' },
]

function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative bg-white py-20">
      <Title kicker="Como ele trabalha" title="Um gerente que faz o que precisa ser feito" text="O ERP Divino assume a parte repetitiva da gerência. As decisões continuam com você." />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 px-5 md:grid-cols-3">
        {pilares.map((p) => (
          <article key={p.t} className="rounded-3xl bg-white p-7 text-center shadow-[0_20px_50px_-20px_rgba(14,31,58,.25)] ring-1 ring-[#ded3c8]/60">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#f39416,#da6116)] text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)]">
              <p.icon className="size-7" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-ink-950">{p.t}</h3>
            <p className="mt-2 leading-relaxed text-ink-700">{p.d}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 text-center"><Pill href={mail()}>Falar com a equipe</Pill></div>
    </section>
  )
}

/* ---------- 3. O que ele faz (linhas alternadas) ---------- */
type Job = { screen?: keyof typeof screens; icon: LucideIcon; kicker: string; t: string; d: string; bullets: string[]; card: { icon: LucideIcon; t: string; v: string; tone: string }[] }
const jobs: Job[] = [
  {
    screen: 'ponto', icon: ScanFace, kicker: 'Ele controla o ponto', t: 'Sabe quem chegou, quem atrasou e quem faltou.',
    d: 'O tablet da entrada vira terminal de ponto. A pessoa olha para a câmera, vira o rosto e a batida fica registrada.',
    bullets: ['Prova de vida: foto impressa ou na tela não passa', 'Faltas, atrasos e saldo calculados, com feriados e folgas', 'Cada funcionário vê a própria apuração'],
    card: [{ icon: ScanFace, t: 'Maria · Entrada', v: '07:58', tone: 'text-emerald-600' }, { icon: AlarmClock, t: 'Atrasos no mês', v: '1', tone: 'text-red-600' }, { icon: CalendarCheck2, t: 'Saldo de horas', v: '+02:15', tone: 'text-emerald-600' }],
  },
  {
    screen: 'tarefas', icon: ClipboardCheck, kicker: 'Ele cobra a rotina', t: 'Distribui as tarefas e só aceita o que foi provado.',
    d: 'As tarefas recorrentes aparecem sozinhas. Para concluir, a pessoa manda de 1 a 3 fotos, e você aprova ou devolve.',
    bullets: ['Quadro de tarefas por pessoa e por setor', 'Foto obrigatória para concluir', 'Ranking de pontos e Zona de tarefas para motivar a equipe'],
    card: [{ icon: Camera, t: 'Fechar caixa', v: '2/2 fotos', tone: 'text-gold-600' }, { icon: Check, t: 'Aprovadas hoje', v: '18', tone: 'text-emerald-600' }, { icon: Trophy, t: '1º no ranking', v: '2.215 pts', tone: 'text-amber-600' }],
  },
  {
    screen: 'cmv', icon: TrendingUp, kicker: 'Ele vigia os preços', t: 'Confere cada nota e avisa quando o fornecedor aumentou.',
    d: 'Mande o XML ou tire foto da nota. Cada item é comparado com a última compra, e o gráfico mostra quem subiu em 1, 7 ou 30 dias.',
    bullets: ['Preço antes e agora, item por item', 'Ficha técnica e CMV, com exportação em Excel e PDF', 'Pedido ao fornecedor com a mensagem pronta para o WhatsApp'],
    card: [{ icon: TrendingUp, t: 'Queijo muçarela', v: '+10,6%', tone: 'text-red-600' }, { icon: TrendingUp, t: 'Filé mignon', v: '+7,7%', tone: 'text-red-600' }, { icon: TrendingUp, t: 'Tomate', v: '−13,2%', tone: 'text-emerald-600' }],
  },
  {
    screen: 'financeiro', icon: Wallet, kicker: 'Ele cuida das contas', t: 'Não deixa boleto vencer escondido e fecha a DRE do mês.',
    d: 'Aponte a câmera para o código de barras e o boleto entra com valor e vencimento. Importe o extrato e concilie sem digitar.',
    bullets: ['Leitura de boleto pela câmera e QR Code de PIX', 'Extrato em OFX ou CSV, conciliação e DRE gerencial', 'Despesas fixas e uso pessoal separados do caixa'],
    card: [{ icon: Receipt, t: 'Boletos a vencer', v: '3', tone: 'text-amber-600' }, { icon: Wallet, t: 'Pagos no mês', v: 'R$ 18.420', tone: 'text-emerald-600' }, { icon: ChartNoAxesCombined, t: 'Resultado (DRE)', v: 'R$ 37.300', tone: 'text-ink-900' }],
  },
  {
    screen: 'motoboys', icon: Bike, kicker: 'Ele fecha a semana', t: 'Sabe quem trabalhou e quanto cada um tem a receber.',
    d: 'Motoboys e diaristas numa grade semanal: trabalhou, folga ou pendente, com frete e diária. No fim de semana, ele avisa quem falta pagar.',
    bullets: ['Grade da semana por pessoa e por dia', 'Pagar o dia com um toque', 'Escala de diaristas por data'],
    card: [{ icon: Bike, t: 'Rafael · semana', v: 'R$ 506', tone: 'text-ink-900' }, { icon: Bell, t: 'Pagamentos pendentes', v: '2', tone: 'text-red-600' }, { icon: CalendarCheck2, t: 'Diaristas hoje', v: '1', tone: 'text-ink-900' }],
  },
  {
    icon: Boxes, kicker: 'Ele organiza o resto', t: 'Estoque, compras, agenda e avisos no mesmo lugar.',
    d: 'Inventário, solicitações de compra, agenda, mural de avisos, calendário de escala e relatórios. Mais de 30 telas ligadas entre si.',
    bullets: ['Solicitações de compra com aprovação', 'Mural de avisos para a equipe', 'Permissões por grupo e auditoria de quem fez o quê'],
    card: [{ icon: Boxes, t: 'Itens abaixo do mínimo', v: '4', tone: 'text-amber-600' }, { icon: ShoppingBasket, t: 'Solicitações abertas', v: '2', tone: 'text-ink-900' }, { icon: ShieldCheck, t: 'Ações auditadas hoje', v: '146', tone: 'text-ink-900' }],
  },
]

function JobVisual({ job, i }: { job: Job; i: number }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <Blob variant={(i % 3) as 0 | 1 | 2} className="absolute inset-0 size-full" />
      <span className="absolute top-[12%] left-[10%] grid size-16 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur">
        <job.icon className="size-8" />
      </span>
      <div className="absolute right-[6%] bottom-[10%] w-[72%] rounded-3xl bg-white p-4 shadow-[0_30px_60px_-25px_rgba(14,31,58,.6)]">
        {job.card.map((c) => (
          <div key={c.t} className="flex items-center justify-between gap-3 border-b border-[#efe7de] py-2.5 last:border-0">
            <span className="flex min-w-0 items-center gap-2.5 text-sm text-ink-700">
              <c.icon className="size-4 shrink-0 text-gold-500" />
              <span className="truncate">{c.t}</span>
            </span>
            <b className={`shrink-0 text-sm tabular-nums ${c.tone}`}>{c.v}</b>
          </div>
        ))}
        <p className="mt-1 text-right text-[10px] text-ink-300">exemplo</p>
      </div>
    </div>
  )
}

function ScreenVisual({ job, i }: { job: Job; i: number }) {
  const Screen = screens[job.screen!]
  return (
    <div className="relative">
      <Blob variant={(i % 3) as 0 | 1 | 2} className="pointer-events-none absolute -top-10 -left-10 size-56 opacity-80 sm:size-72" />
      <Blob variant={((i + 1) % 3) as 0 | 1 | 2} className="pointer-events-none absolute -right-8 -bottom-10 size-40 opacity-60 sm:size-56" />
      <div className="relative"><Screen /></div>
    </div>
  )
}

function Telas() {
  return (
    <section id="telas" className="relative overflow-hidden bg-white pb-24">
      <Title kicker="Veja por dentro" title="Tudo o que acontece na empresa, numa tela só" text="Esta é a Visão geral do sistema: pagamentos, boletos, PIX, tarefas e agendas, atualizados o tempo todo." />
      <div className="relative mx-auto mt-14 max-w-5xl px-5">
        <Blob variant={1} className="pointer-events-none absolute -top-16 -left-16 size-72 opacity-70" />
        <Blob variant={2} className="pointer-events-none absolute -right-12 -bottom-16 size-80 opacity-60" />
        <div className="relative"><DashboardScreen /></div>
      </div>
    </section>
  )
}

function Recursos() {
  return (
    <section id="recursos" className="relative overflow-hidden bg-[#fbf6f1] py-24">
      <div className="pointer-events-none absolute top-40 -right-40 size-96 rounded-full bg-orange-100/70 blur-3xl" />
      <Title kicker="O que ele faz" title="A empresa funciona mesmo quando você não está lá" text="Cada tarefa de um bom gerente, feita todos os dias, sem esquecer nada." />
      <div className="relative mx-auto mt-16 max-w-6xl space-y-24 px-5">
        {jobs.map((j, i) => (
          <div key={j.kicker} className={`grid gap-10 lg:gap-14 ${j.screen ? 'items-start' : 'items-center'} ${j.screen ? (i % 2 ? 'lg:grid-cols-[1fr_1.45fr]' : 'lg:grid-cols-[1.45fr_1fr]') : 'md:grid-cols-2'}`}>
            <div className={`relative min-w-0 ${i % 2 ? (j.screen ? 'lg:order-2' : 'md:order-2') : ''}`}>
              {j.screen ? <ScreenVisual job={j} i={i} /> : <JobVisual job={j} i={i} />}
            </div>
            <div className={j.screen ? 'lg:sticky lg:top-28' : ''}>
              <Kicker>{String(i + 1).padStart(2, '0')} · {j.kicker}</Kicker>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance text-ink-950 sm:text-3xl">{j.t}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-700">{j.d}</p>
              <ul className="mt-6 space-y-3">
                {j.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-3" strokeWidth={3} /></span>
                    <span className="text-ink-800">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- 4. Para quem é ---------- */
const segmentos: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: UtensilsCrossed, t: 'Restaurantes e bares', d: 'Cozinha, salão, motoboys e CMV sob controle.' },
  { icon: Croissant, t: 'Lanchonetes e padarias', d: 'Rotina de produção e limpeza com prova em foto.' },
  { icon: Store, t: 'Comércio e varejo', d: 'Equipe de loja, estoque e fornecedores.' },
  { icon: ShoppingBasket, t: 'Mercados e atacados', d: 'Inventário, compras e variação de preço.' },
  { icon: Stethoscope, t: 'Clínicas e salões', d: 'Ponto, escala e tarefas da equipe.' },
  { icon: Wrench, t: 'Oficinas', d: 'Serviços do dia distribuídos e conferidos.' },
  { icon: Dumbbell, t: 'Academias', d: 'Escala, limpeza e manutenção em dia.' },
  { icon: Building2, t: 'Serviços e escritórios', d: 'Agenda, tarefas e financeiro no mesmo lugar.' },
]

function ParaQuem() {
  return (
    <section id="para-quem" className="bg-white py-24">
      <Title kicker="Para quem é" title="Para qualquer empresa com equipe" text="Nasceu dentro de um restaurante em operação. Serve para todo negócio que precisa de alguém de olho na rotina." />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {segmentos.map((s) => (
          <article key={s.t} className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_45px_-22px_rgba(14,31,58,.3)] ring-1 ring-[#ded3c8]/60">
            <div className="grid h-24 place-items-center bg-[linear-gradient(135deg,#f39416,#da6116_55%,#0e1f3a)] text-white">
              <s.icon className="size-9" />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-ink-950">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{s.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- 5. Assistente ---------- */
function Assistente() {
  const chat = [
    { me: true, t: 'Ranking' },
    { me: false, t: 'O ranking conta só tarefas aprovadas. Neste mês, a Juliana lidera com 2.215 pontos.' },
    { me: true, t: 'Boletos' },
    { me: false, t: 'Há 3 boletos a vencer nesta semana, somando R$ 4.380,00. Quer abrir a página de Boletos?' },
  ]
  return (
    <section id="assistente" className="relative overflow-hidden bg-ink-950 text-white">
      <Wave fill="#ffffff" flip />
      <div className="pointer-events-none absolute top-24 -right-24 size-[30rem] opacity-30"><Blob variant={2} className="size-full" /></div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <Kicker light>Ele conversa com a equipe</Kicker>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">Um assistente dentro do sistema, para o dono e para cada funcionário</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">
            Toque no chef no canto da tela, escolha o assunto e ele explica, mostra os números do momento e leva direto para a página certa. Cada pessoa só vê o que tem permissão para ver.
          </p>
          <p className="mt-4 text-sm text-white/55">É um assistente guiado por assuntos, não uma inteligência artificial.</p>
        </div>
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-paper text-ink-900 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
          <div className="flex items-center gap-3 bg-white px-5 py-4">
            <img src="/divino-assistente-azul.png" alt="" width="40" height="40" className="size-10 object-contain" />
            <div><p className="text-sm font-bold">Assistente Divino</p><p className="text-xs text-ink-500">Escolha um assunto</p></div>
          </div>
          <div className="space-y-3 p-5">
            {chat.map((m, i) => (
              <div key={i} className={m.me ? 'flex justify-end' : 'flex'}>
                <p className={`max-w-[82%] rounded-3xl px-4 py-2.5 text-sm leading-snug ${m.me ? 'rounded-br-lg bg-gold-500 font-semibold text-white' : 'rounded-bl-lg bg-white shadow-sm'}`}>{m.t}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Ponto', 'Tarefas', 'DRE e extratos', 'Motoboys'].map((t) => (
                <span key={t} className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-gold-600">{t}</span>
              ))}
            </div>
            <p className="text-right text-[10px] text-ink-300">exemplo</p>
          </div>
        </div>
      </div>
      <Wave fill="#fbf6f1" />
    </section>
  )
}

/* ---------- 6. Comparativo ---------- */
const compara = [
  'Está de olho todos os dias, inclusive fim de semana e feriado',
  'Confere cada tarefa com foto antes de dar como feita',
  'Sabe na hora quem faltou ou atrasou',
  'Percebe quando o fornecedor aumenta o preço',
  'Lembra do boleto e do pagamento de motoboys e diaristas',
  'Registra quem fez o quê, e quando',
]

function Comparativo() {
  return (
    <section className="bg-[#fbf6f1] py-24">
      <Title kicker="Comparativo" title="O que muda quando a empresa tem um gerente de olho" />
      <div className="mx-auto mt-12 max-w-4xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_25px_60px_-25px_rgba(14,31,58,.3)]">
          <div className="grid grid-cols-[1fr_5.5rem_5.5rem] items-end text-[11px] font-bold uppercase tracking-wide sm:grid-cols-[1fr_9rem_9rem] sm:text-xs">
            <span className="p-4" />
            <span className="p-4 text-center text-ink-500">No improviso</span>
            <span className="rounded-t-2xl bg-[linear-gradient(135deg,#f39416,#da6116)] p-4 text-center text-white">Com o {brand.name}</span>
          </div>
          {compara.map((r) => (
            <div key={r} className="grid grid-cols-[1fr_5.5rem_5.5rem] items-center border-t border-[#efe7de] text-sm sm:grid-cols-[1fr_9rem_9rem]">
              <span className="p-4 font-medium text-ink-900">{r}</span>
              <span className="flex justify-center p-4"><X className="size-5 text-ink-300" /></span>
              <span className="flex justify-center bg-orange-50 p-4"><span className="grid size-7 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-4" strokeWidth={3} /></span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 7. Como começar ---------- */
function Comecar() {
  const passos = [
    { t: 'Fale com a gente', d: `Mande um e-mail para ${brand.email} contando como é a sua empresa.` },
    { t: 'Configuramos com você', d: 'Equipe, grupos de acesso, fornecedores e a rotina de tarefas.' },
    { t: 'O gerente começa a trabalhar', d: 'Ponto, tarefas, notas e contas rodando com a sua equipe.' },
  ]
  return (
    <section className="bg-white py-24">
      <Title kicker="Como começar" title="Do primeiro e-mail ao gerente trabalhando" />
      <ol className="mx-auto mt-14 grid max-w-5xl gap-6 px-5 md:grid-cols-3">
        {passos.map((p, i) => (
          <li key={p.t} className="relative rounded-3xl bg-[#fbf6f1] p-7">
            <span className="grid size-12 place-items-center rounded-full bg-ink-950 text-lg font-bold text-gold-400">{i + 1}</span>
            <h3 className="mt-5 text-lg font-bold text-ink-950">{p.t}</h3>
            <p className="mt-2 leading-relaxed text-ink-700">{p.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------- 8. Planos ---------- */
function Planos() {
  const planos = [
    { n: 'Básico', d: 'Para começar a organizar a rotina da equipe.' },
    { n: 'Profissional', d: 'Para ter o gerente digital completo no dia a dia.', destaque: true },
    { n: 'Max', d: 'Para empresas maiores ou com mais de uma unidade.' },
  ]
  return (
    <section id="planos" className="relative overflow-hidden bg-[#fbf6f1] py-24">
      <Title kicker="Planos" title="Um plano para cada tamanho de empresa" text="Os valores dependem do tamanho da equipe. Fale com a gente e receba uma proposta." />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 px-5 md:grid-cols-3">
        {planos.map((p) => (
          <article key={p.n} className={`flex flex-col rounded-3xl p-8 text-center ${p.destaque ? 'bg-[linear-gradient(160deg,#0e1f3a,#3a2a3c_60%,#b8500f)] text-white shadow-[0_30px_60px_-25px_rgba(14,31,58,.7)] md:-translate-y-3' : 'bg-white shadow-[0_20px_45px_-22px_rgba(14,31,58,.3)]'}`}>
            {p.destaque && <span className="mx-auto mb-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-white">Mais escolhido</span>}
            <h3 className="text-2xl font-bold">{p.n}</h3>
            <p className={`mt-3 flex-1 leading-relaxed ${p.destaque ? 'text-white/80' : 'text-ink-700'}`}>{p.d}</p>
            <p className={`mt-6 text-sm font-semibold ${p.destaque ? 'text-gold-400' : 'text-gold-600'}`}>Valor sob consulta</p>
            <Pill href={mail(`Proposta do plano ${p.n}`)} className="mt-5" light={p.destaque}>Pedir proposta</Pill>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- 9. Dúvidas ---------- */
const extraFaq = [
  { q: 'O ERP Divino substitui um gerente?', a: 'Ele assume a parte repetitiva da gerência: distribuir tarefas, cobrar e conferir com foto, controlar o ponto, lembrar de pagamentos e avisar quando algo sai do trilho. As decisões continuam com você e com quem você escolher.' },
  { q: 'O assistente é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você tem permissão para ver e leva até a página certa.' },
]

function Duvidas() {
  return (
    <section id="duvidas" className="bg-white py-24">
      <Title kicker="Dúvidas" title="Perguntas frequentes" />
      <div className="mx-auto mt-12 max-w-3xl space-y-3 px-5">
        {[...extraFaq, ...faq].map((f) => (
          <details key={f.q} className="group rounded-2xl bg-[#fbf6f1] px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-950 [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="size-5 shrink-0 text-gold-500 transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------- 10. Contato ---------- */
function Contato() {
  const msg = encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)
  return (
    <section id="contato" className="relative overflow-hidden bg-[linear-gradient(125deg,#0e1f3a_0%,#3a2a3c_40%,#b8500f_78%,#f39416_100%)] text-white">
      <Wave fill="#ffffff" flip />
      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center">
        <img src="/divino-assistente-azul.png" alt="" width="80" height="80" className="mx-auto size-20 object-contain" />
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-5xl">Contrate o gerente que nunca tira folga</h2>
        <p className="mt-4 text-lg text-white/80">Conte como é a sua empresa e a gente mostra o {brand.name} funcionando com a sua rotina.</p>
        <a href={mail()} className="mt-6 inline-block text-xl font-bold underline decoration-gold-400 decoration-2 underline-offset-8 sm:text-2xl">{brand.email}</a>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Pill href={mail()}><Mail className="size-4" /> Enviar e-mail</Pill>
          {brand.whatsapp && (
            <Pill href={`https://wa.me/${brand.whatsapp}?text=${msg}`} light><MessageCircle className="size-4" /> WhatsApp</Pill>
          )}
        </div>
      </div>
    </section>
  )
}

export function Landing() {
  return (
    <>
      <Hero />
      <ComoFunciona />
      <Telas />
      <Recursos />
      <ParaQuem />
      <Assistente />
      <Comparativo />
      <Comecar />
      <Planos />
      <Duvidas />
      <Contato />
    </>
  )
}

