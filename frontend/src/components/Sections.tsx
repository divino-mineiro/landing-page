import { Archive, Bell, CalendarDays, CalendarRange, ChartColumn, ChefHat, Check, Headset, Megaphone, Plus, Quote, ScrollText, ShieldCheck, ShoppingCart, Truck, Unlock, UserRound, Zap, type LucideIcon } from 'lucide-react'
import { clientLogos, faq, integrations, modules, plans, segments, steps, testimonials, trial, trustPillars } from '../content'
import { Reveal } from '../lib/motion'
import { Cta } from './Cta'

const icons: Record<string, LucideIcon> = {
  calendar: CalendarRange,
  agenda: CalendarDays,
  megaphone: Megaphone,
  chef: ChefHat,
  package: Archive,
  truck: Truck,
  cart: ShoppingCart,
  chart: ChartColumn,
  shield: ShieldCheck,
  scroll: ScrollText,
  user: UserRound,
  bell: Bell,
}

function SectionTitle({ kicker, title, text, light }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${light ? 'text-gold-400' : 'text-gold-600'}`}>{kicker}</p>
      <h2 className={`mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl ${light ? 'text-paper' : 'text-ink-950'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg leading-relaxed text-pretty ${light ? 'text-ink-300' : 'text-ink-700'}`}>{text}</p>}
    </Reveal>
  )
}

export function Modules() {
  return (
    <section id="modulos" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          kicker="E tem mais"
          title="Tudo que vem junto."
          text="Mais de 30 telas ligadas entre si. Estas são as que mais aparecem no dia a dia, além das que você já viu acima."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((f, i) => {
            const Icon = icons[f.icon] ?? Archive
            return (
              <Reveal key={f.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <article className="h-full rounded-2xl border border-[#ded3c8] bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-gold-500/40">
                  <div className="grid size-11 place-items-center rounded-xl bg-orange-100 text-gold-500">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-ink-950">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{f.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section id="como-funciona" className="bg-ink-950 py-24 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Como funciona" title="Do cadastro à primeira nota fiscal em poucos dias." light />
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i as 0 | 1 | 2} className="relative border-t border-paper/15 pt-6">
              <span className="text-6xl font-bold text-gold-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-paper/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Plans() {
  return (
    <section id="planos" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Planos" title="Um plano para cada fase da empresa." text={`Todos começam com ${trial.days} dias grátis, sem cartão. Sem fidelidade, com implantação e treinamento inclusos.`} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col rounded-2xl p-8 ${
                p.featured ? 'bg-ink-900 text-paper shadow-[0_30px_60px_-25px_rgba(0,24,43,0.6)]' : 'border border-[#ded3c8] bg-white shadow-card'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.featured && <span className="rounded-full bg-gold-500 px-2.5 py-1 text-xs font-semibold text-white">Mais escolhido</span>}
              </div>
              <p className={`mt-2 text-sm ${p.featured ? 'text-ink-300' : 'text-ink-500'}`}>{p.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className={`font-bold tabular-nums ${p.price.startsWith('R$') ? 'text-4xl' : 'text-3xl'}`}>{p.price}</span>
                <span className={p.featured ? 'text-ink-300' : 'text-ink-500'}>{p.period}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? 'text-gold-400' : 'text-gold-600'}`} strokeWidth={2.5} />
                    <span className={p.featured ? 'text-paper/90' : 'text-ink-800'}>{it}</span>
                  </li>
                ))}
              </ul>
              <Cta intent={p.cta === 'demo' ? 'demo' : 'trial'} variant={p.featured ? 'gold' : 'dark'} className="mt-8 px-5 py-3">
                {p.cta === 'demo' ? 'Falar com especialista' : trial.cta}
              </Cta>
            </article>
          ))}
        </div>
      </div>
      <TrustPillars />
    </section>
  )
}

export function Faq() {
  return (
    <section id="duvidas" className="bg-white py-10 sm:py-14">
      <div className="mx-auto grid max-w-6xl gap-5 px-5 lg:grid-cols-[1fr_1.4fr] lg:gap-9">
        <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">Perguntas frequentes</h2>
        <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {faq.map((f) => (
            <details key={f.q} className="group py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-base font-medium text-ink-950 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-4 shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Segments() {
  const list = [...segments, ...segments]
  return (
    <section aria-label="Segmentos atendidos" className="overflow-hidden border-b border-[#ded3c8] bg-white py-5">
      <div className="marquee flex w-max items-center gap-3">
        {list.map((s, i) => (
          <span key={i} className="flex items-center gap-3 text-lg font-semibold whitespace-nowrap text-ink-700">
            {s}
            <span className="size-1.5 rounded-full bg-gold-500" />
          </span>
        ))}
      </div>
    </section>
  )
}

export function Integrations() {
  return (
    <section id="integracoes" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          kicker="Integrações"
          title="Entra foto, XML e extrato. Sai Excel, PDF e PIX."
          text="O sistema lê o que você já recebe e entrega o que o contador e o fornecedor pedem."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.map((g) => (
            <div key={g.group} className="rounded-2xl border border-[#ded3c8] bg-white p-6 shadow-card">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-600">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="rounded-lg bg-paper px-2.5 py-1.5 text-sm text-ink-800">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="bg-gold-500 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Teste com a sua equipe, não com uma apresentação.
          </h2>
          <p className="mt-2 text-white/85">{trial.days} dias com tudo liberado · {trial.note.toLowerCase()}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Cta intent="trial" variant="outline" arrow className="px-6 py-3.5">{trial.cta}</Cta>
          <Cta intent="demo" variant="outlineLight" className="px-6 py-3.5">Prefiro uma demonstração</Cta>
        </div>
      </div>
    </section>
  )
}

const pillarIcons: LucideIcon[] = [Headset, ShieldCheck, Zap, Unlock]

export function TrustPillars() {
  return (
    <div className="mx-auto mt-16 grid max-w-6xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
      {trustPillars.map((p, i) => {
        const Icon = pillarIcons[i % pillarIcons.length]
        return (
          <div key={p.title} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-gold-600" />
            <div>
              <h3 className="font-semibold text-ink-950">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">{p.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Só aparece quando houver depoimentos ou logos reais em content.ts. */
export function SocialProof() {
  if (testimonials.length === 0 && clientLogos.length === 0) return null
  return (
    <section id="clientes" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Clientes" title="Quem já organizou a operação." />
        {clientLogos.length > 0 && (
          <ul className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-6">
            {clientLogos.map((l) => (
              <li key={l.name}>
                <img src={l.logo} alt={l.name} className="h-8 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" loading="lazy" />
              </li>
            ))}
          </ul>
        )}
        {testimonials.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name + t.quote} className="flex flex-col rounded-2xl bg-paper p-7">
                <Quote className="size-6 text-gold-500" />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-900">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-ink-950">{t.name}</span>
                  <span className="block text-ink-500">{t.role}{t.city ? ` · ${t.city}` : ''}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
