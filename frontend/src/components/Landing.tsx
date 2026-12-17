// Landing 2.2 — estilo da referência "Forcha": gradiente forte, ondas, formas redondas
// e a dupla Divino Mineiro ERP como personagens. Telas do sistema em miniatura nos cards.
import {
  Bell, Camera, Check, ClipboardCheck, Eye, Mail, MessageCircle, Plus, ScanFace, TrendingUp, Wallet, X, type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { brand, faq } from '../content'
import { DashboardScreen, screens } from './screens'

const mail = (subject = 'Quero conhecer o ERP Divino') =>
  `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)}`

const GRAD = 'bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_35%,#b8500f_62%,#0e1f3a_100%)]'

function Pill({ href, children, variant = 'solid', className = '' }: { href: string; children: ReactNode; variant?: 'solid' | 'white' | 'outline' | 'outlineLight'; className?: string }) {
  const v = {
    solid: 'bg-gold-500 text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713]',
    white: 'bg-white text-gold-600 shadow-[0_12px_24px_-12px_rgba(0,0,0,.4)] hover:bg-orange-50',
    outline: 'border-2 border-gold-500 text-gold-600 hover:bg-orange-50',
    outlineLight: 'border-2 border-white/80 text-white hover:bg-white/10',
  }[variant]
  return (
    <a href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${v} ${className}`}>
      {children}
    </a>
  )
}

function Heading({ over, title, text, center = true, light = false }: { over?: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl px-5 text-center' : 'max-w-xl'}>
      {over && <p className={`text-sm font-bold ${light ? 'text-orange-200' : 'text-gold-500'}`}>{over}</p>}
      <h2 className={`lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] ${light ? 'text-white' : 'grad-text'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/85' : 'text-ink-700'}`}>{text}</p>}
    </div>
  )
}

function Wave({ fill = '#fff', className = '' }: { fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className={`block h-20 w-full sm:h-32 ${className}`} aria-hidden>
      <path d="M0 140V70C240 10 480 0 720 40s480 90 720 20v80Z" fill={fill} />
    </svg>
  )
}

/** Forma orgânica em gradiente (decoração). */
function Blob({ className = '', d = 0 }: { className?: string; d?: 0 | 1 }) {
  const path = [
    'M421 63c62 52 92 151 66 238s-109 162-205 175S82 437 37 352-3 152 64 84 359 11 421 63Z',
    'M439 96c48 78 54 186-4 262s-180 120-271 92S2 342 4 246 64 70 158 28s233-10 281 68Z',
  ][d]
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden>
      <defs>
        <linearGradient id={`b${d}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7a531" />
          <stop offset=".6" stopColor="#da6116" />
          <stop offset="1" stopColor="#0e1f3a" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#b${d})`} />
    </svg>
  )
}

/* ---------------- 1. Abertura ---------------- */
function Bubble({ icon: Icon, t, d, className }: { icon: LucideIcon; t: string; d: string; className: string }) {
  return (
    <div className={`bob absolute flex items-center gap-2.5 rounded-2xl bg-white py-2.5 pr-4 pl-2.5 text-left shadow-[0_18px_40px_-15px_rgba(0,0,0,.45)] ${className}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-100 text-gold-500"><Icon className="size-4.5" /></span>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-ink-900">{t}</span>
        <span className="block text-xs text-ink-500">{d}</span>
      </span>
    </div>
  )
}

function Hero() {
  return (
    <section id="topo" className={`relative overflow-hidden ${GRAD} pt-24 text-white`}>
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-white/10" />
      <div aria-hidden className="pointer-events-none absolute top-24 right-[-12rem] size-[30rem] rounded-full bg-white/[0.07]" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-6 px-5 lg:grid-cols-[1fr_1.05fr]">
        <div className="pt-10 pb-6 lg:pb-28">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span className="size-2 rounded-full bg-white" /> Seu gerente digital
          </p>
          <h1 className="lp-h mt-5 text-[clamp(2.4rem,5.4vw,4rem)] leading-[1.08] text-balance">
            O gerente que nunca tira folga
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
            Passa o serviço para a equipe, confere com foto, controla o ponto, vigia os preços e te avisa quando algo sai do trilho.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href={mail()} variant="white">Falar com a equipe</Pill>
            <Pill href="#como-funciona" variant="outlineLight">Como funciona</Pill>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[600px]">
          <div aria-hidden className="absolute inset-x-[6%] bottom-0 top-[12%] rounded-t-full bg-white/15" />
          <img src="/dupla-divino.webp" alt="A dupla do Divino Mineiro ERP, de braços cruzados, com a camisa da marca" width="1200" height="800" className="relative block h-auto w-full" fetchPriority="high" />
          <Bubble icon={ScanFace} t="Equipe completa" d="12 de 12 bateram o ponto" className="top-[18%] -left-2 sm:left-0" />
          <Bubble icon={Camera} t="Tarefa aprovada" d="Fechar caixa · 2 fotos" className="top-[44%] -right-2 hidden sm:flex [animation-delay:-2.5s]" />
        </div>
      </div>
      <Wave className="-mt-px" />
    </section>
  )
}

/* ---------------- 2. Faça mais ---------------- */
function FacaMais() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[440px]">
          <Blob className="absolute inset-0 size-full" />
          <div className="absolute inset-[9%] overflow-hidden rounded-full bg-[#fff3e8]">
            <img src="/dupla-divino.webp" alt="" width="1200" height="800" className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2" loading="lazy" />
          </div>
        </div>
        <div>
          <Heading center={false} title="Faça mais com a sua equipe, com menos correria" text={`O ${brand.name} nasceu dentro de um restaurante em operação. Ele assume a parte repetitiva da gerência para você cuidar do que importa: o cliente, o produto e o crescimento.`} />
          <ul className="mt-6 space-y-3">
            {['A rotina acontece mesmo quando você não está lá', 'Nada fica no "eu fiz": tudo tem foto e registro', 'Você fica sabendo dos problemas antes que cresçam'].map((t) => (
              <li key={t} className="flex gap-3 text-ink-800"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-3" strokeWidth={3} /></span>{t}</li>
            ))}
          </ul>
          <Pill href={mail()} variant="outline" className="mt-8">Quero conhecer</Pill>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3. Como ele trabalha ---------------- */
const pilares = [
  { icon: ClipboardCheck, t: 'Passa o serviço', d: 'As tarefas certas chegam no celular de cada pessoa, na hora certa, todos os dias.' },
  { icon: Eye, t: 'Cobra e confere', d: 'A tarefa só termina com foto e o ponto é batido pelo rosto. Nada fica no "eu fiz".' },
  { icon: Bell, t: 'Te mantém informado', d: 'Preço que subiu, boleto vencendo, pagamento pendente: você fica sabendo antes.' },
]

function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Como ele trabalha" title="Um gerente que faz o que precisa ser feito" text="As decisões continuam com você. O trabalho repetitivo fica com ele." />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 px-5 md:grid-cols-3">
        {pilares.map((p) => (
          <article key={p.t} className="rounded-3xl bg-white p-8 text-center shadow-[0_22px_50px_-25px_rgba(184,80,15,.45)]">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-orange-100 text-gold-500"><p.icon className="size-8" /></span>
            <h3 className="lp-h mt-5 text-lg text-ink-900">{p.t}</h3>
            <p className="mt-2 leading-relaxed text-ink-700">{p.d}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 text-center"><Pill href={mail()}>Falar com a equipe</Pill></div>
    </section>
  )
}

/* ---------------- 4. O que ele faz (cards com miniatura da tela) ---------------- */
type Card = { screen: keyof typeof screens; icon: LucideIcon; t: string; d: string }
const cards: Card[] = [
  { screen: 'ponto', icon: ScanFace, t: 'Controla o ponto', d: 'Ponto pelo rosto no tablet da entrada. Faltas, atrasos e saldo calculados sozinhos.' },
  { screen: 'tarefas', icon: ClipboardCheck, t: 'Cobra a rotina', d: 'Tarefas com foto obrigatória, aprovação do gestor e ranking de pontos da equipe.' },
  { screen: 'cmv', icon: TrendingUp, t: 'Vigia os preços', d: 'Foto da nota fiscal mostra na hora o que o fornecedor aumentou.' },
  { screen: 'financeiro', icon: Wallet, t: 'Cuida das contas', d: 'Boleto lido pela câmera, QR Code de PIX, extrato conciliado e DRE do mês.' },
  { screen: 'motoboys', icon: Bell, t: 'Fecha a semana', d: 'Diárias, fretes e pagamentos de motoboys e diaristas, com aviso de pendência.' },
]

function Mini({ screen }: { screen: keyof typeof screens }) {
  const S = screens[screen]
  return (
    <div className="relative h-60 overflow-hidden bg-[linear-gradient(160deg,#fff3e8,#ffe2c9)]">
      <div className="pointer-events-none absolute top-4 left-4 w-[170%] origin-top-left scale-[0.58] select-none" aria-hidden>
        <S />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
    </div>
  )
}

function OQueFaz() {
  return (
    <section id="recursos" className="bg-white py-20 sm:py-24">
      <Heading over="O que ele faz" title="Cada tarefa de um bom gerente, todos os dias" text="Estas são telas do próprio sistema, com dados de exemplo." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <article key={c.t} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]">
            <Mini screen={c.screen} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="lp-h flex items-center gap-2 text-lg text-ink-900"><c.icon className="size-5 text-gold-500" />{c.t}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-700">{c.d}</p>
            </div>
          </article>
        ))}
        <article className={`flex flex-col justify-center rounded-3xl ${GRAD} p-8 text-white`}>
          <h3 className="lp-h text-2xl">E mais de 30 telas</h3>
          <p className="mt-3 leading-relaxed text-white/90">Estoque e inventário, solicitações de compra, agenda, mural de avisos, calendário de escala, relatórios, permissões e auditoria.</p>
          <Pill href={mail()} variant="white" className="mt-6 self-start">Ver tudo numa demonstração</Pill>
        </article>
      </div>
    </section>
  )
}

/* ---------------- 5. Visão geral ---------------- */
function VisaoGeral() {
  return (
    <section className={`relative overflow-hidden ${GRAD} text-white`}>
      <Wave fill="#fff" className="rotate-180" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Heading center={false} light over="Visão geral" title="Você acompanha tudo de onde estiver" text="Pagamentos, boletos, PIX, tarefas e agendas numa tela só, no celular ou no computador. Cada pessoa vê só o que pode ver." />
          <Pill href={mail()} variant="white" className="mt-8">Agendar demonstração</Pill>
        </div>
        <div className="relative h-[300px] overflow-hidden rounded-3xl bg-white/10 p-4 ring-1 ring-white/20 sm:h-[380px]">
          <div className="pointer-events-none w-[200%] origin-top-left scale-50 select-none sm:w-[160%] sm:scale-[0.62]" aria-hidden><DashboardScreen /></div>
        </div>
      </div>
      <Wave fill="#fff" />
    </section>
  )
}

/* ---------------- 6. Assistente ---------------- */
function Assistente() {
  const chat = [
    { me: true, t: 'Ranking' },
    { me: false, t: 'Neste mês, a Juliana lidera com 2.215 pontos.' },
    { me: true, t: 'Boletos' },
    { me: false, t: 'Há 3 boletos a vencer nesta semana, somando R$ 4.380,00.' },
  ]
  return (
    <section id="assistente" className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <Heading center={false} over="Assistente" title="Ele também tira as dúvidas da equipe" text="Toque no chef no canto da tela, escolha o assunto e ele explica, mostra os números do momento e leva para a página certa. Não é inteligência artificial: funciona por assuntos prontos." />
        <div className="relative mx-auto w-full max-w-[420px]">
          <Blob d={1} className="absolute -inset-8 size-[calc(100%+4rem)] opacity-90" />
          <div className="relative rounded-[2rem] bg-white p-5 shadow-[0_30px_60px_-25px_rgba(14,31,58,.55)]">
            <div className="flex items-center gap-3">
              <img src="/divino-assistente-azul.png" alt="" width="40" height="40" className="size-10 object-contain" />
              <p className="lp-h text-sm text-ink-900">Assistente Divino</p>
            </div>
            <div className="mt-4 space-y-2.5">
              {chat.map((m, i) => (
                <div key={i} className={m.me ? 'flex justify-end' : 'flex'}>
                  <p className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm ${m.me ? 'rounded-br-md bg-gold-500 font-bold text-white' : 'rounded-bl-md bg-[#fff3e8] text-ink-900'}`}>{m.t}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-right text-[10px] text-ink-300">exemplo</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 7. Para quem + comparativo ---------------- */
const segmentos = ['Restaurantes e bares', 'Lanchonetes e padarias', 'Delivery', 'Comércio e varejo', 'Mercados e atacados', 'Clínicas e salões', 'Oficinas', 'Academias', 'Serviços e escritórios']
const compara = [
  'Está de olho todos os dias, inclusive fim de semana e feriado',
  'Confere cada tarefa com foto antes de dar como feita',
  'Sabe na hora quem faltou ou atrasou',
  'Percebe quando o fornecedor aumenta o preço',
  'Lembra do boleto e do pagamento de motoboys e diaristas',
]

function ParaQuem() {
  return (
    <section id="para-quem" className="bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Para quem é" title="Para qualquer empresa com equipe" />
      <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 px-5">
        {segmentos.map((s) => (
          <li key={s} className="rounded-full bg-white px-5 py-2.5 font-semibold text-ink-800 shadow-[0_10px_25px_-15px_rgba(184,80,15,.6)]">{s}</li>
        ))}
      </ul>
      <div className="mx-auto mt-16 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_25px_55px_-25px_rgba(14,31,58,.35)]">
          <div className="grid grid-cols-[1fr_5rem_5rem] text-xs font-bold sm:grid-cols-[1fr_8rem_8rem] sm:text-sm">
            <span className="p-4" />
            <span className="p-4 text-center text-ink-500">Sem sistema</span>
            <span className="bg-gold-500 p-4 text-center text-white">{brand.name}</span>
          </div>
          {compara.map((r) => (
            <div key={r} className="grid grid-cols-[1fr_5rem_5rem] items-center border-t border-[#f1e6db] sm:grid-cols-[1fr_8rem_8rem]">
              <span className="p-4 text-[15px] text-ink-900">{r}</span>
              <span className="flex justify-center"><X className="size-5 text-ink-300" /></span>
              <span className="flex h-full items-center justify-center bg-orange-50"><Check className="size-5 text-gold-500" strokeWidth={3} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 8. Planos ---------------- */
function Planos() {
  const planos = [
    { n: 'Básico', d: 'Para organizar a rotina e o ponto da equipe.' },
    { n: 'Profissional', d: 'O gerente digital completo: ponto, tarefas, fornecedores, contas e motoboys.', destaque: true },
    { n: 'Max', d: 'Para empresas maiores ou com mais de uma unidade.' },
  ]
  return (
    <section id="planos" className="bg-white py-20 sm:py-24">
      <Heading over="Planos" title="Um plano para cada tamanho de empresa" text="O valor depende do tamanho da equipe. Conte como é a sua empresa e mandamos uma proposta." />
      <div className="mx-auto mt-12 grid max-w-5xl items-center gap-6 px-5 md:grid-cols-3">
        {planos.map((p) => (
          <article key={p.n} className={`rounded-3xl p-8 text-center ${p.destaque ? `${GRAD} py-12 text-white shadow-[0_30px_60px_-25px_rgba(184,80,15,.8)]` : 'bg-white shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]'}`}>
            <h3 className="lp-h text-2xl">{p.n}</h3>
            <p className={`mt-3 leading-relaxed ${p.destaque ? 'text-white/90' : 'text-ink-700'}`}>{p.d}</p>
            <Pill href={mail(`Proposta do plano ${p.n}`)} variant={p.destaque ? 'white' : 'outline'} className="mt-7">Pedir proposta</Pill>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------- 9. Dúvidas ---------------- */
const extraFaq = [
  { q: 'O ERP Divino substitui um gerente?', a: 'Ele assume a parte repetitiva da gerência: distribuir tarefas, cobrar e conferir com foto, controlar o ponto, lembrar de pagamentos e avisar quando algo sai do trilho. As decisões continuam com você.' },
  { q: 'O assistente é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você pode ver e leva até a página certa.' },
]

function Duvidas() {
  return (
    <section id="duvidas" className="bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Dúvidas" title="Perguntas frequentes" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {[...extraFaq, ...faq].map((f) => (
          <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-20px_rgba(14,31,58,.4)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-500 transition-transform group-open:rotate-45"><Plus className="size-4" /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------------- 10. Contato ---------------- */
function Contato() {
  const msg = encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)
  return (
    <section id="contato" className={`relative overflow-hidden ${GRAD} text-white`}>
      <Wave fill="#fff8f2" className="rotate-180" />
      <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 md:grid-cols-[1.1fr_.9fr]">
        <div className="pb-16 md:pb-24">
          <h2 className="lp-h text-3xl leading-tight text-balance sm:text-5xl">Coloque o gerente para trabalhar na sua empresa</h2>
          <p className="mt-4 max-w-lg text-lg text-white/90">Conte como é a sua empresa. A gente responde e mostra o {brand.name} funcionando com a sua rotina.</p>
          <a href={mail()} className="lp-h mt-6 inline-block break-all text-2xl underline decoration-white/50 underline-offset-8 sm:text-3xl">{brand.email}</a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href={mail()} variant="white"><Mail className="size-4" /> Enviar e-mail</Pill>
            {brand.whatsapp && <Pill href={`https://wa.me/${brand.whatsapp}?text=${msg}`} variant="outlineLight"><MessageCircle className="size-4" /> WhatsApp</Pill>}
          </div>
        </div>
        <img src="/dupla-divino.webp" alt="" width="1200" height="800" className="mx-auto block h-auto w-full max-w-[460px]" loading="lazy" />
      </div>
    </section>
  )
}

export function Landing() {
  return (
    <div className="lp">
      <Hero />
      <FacaMais />
      <ComoFunciona />
      <OQueFaz />
      <VisaoGeral />
      <Assistente />
      <ParaQuem />
      <Planos />
      <Duvidas />
      <Contato />
    </div>
  )
}
