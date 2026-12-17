import { Check, X } from 'lucide-react'
import { assistant, beforeAfter, comparison, impact, segments, showcases, trial } from '../content'
import { CountUp, Reveal } from '../lib/motion'
import { Cta } from './Cta'
import { DashboardScreen, screens } from './screens'

export function Impact() {
  return (
    <section className="border-b border-[#ded3c8] bg-white py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 lg:grid-cols-4">
        {impact.map((s, i) => (
          <Reveal key={s.label} delay={(i % 4) as 0 | 1 | 2 | 3}>
            <p className="text-4xl font-bold tracking-tight text-gold-500 sm:text-5xl">
              <CountUp value={s.value} />
              <span>{s.suffix}</span>
            </p>
            <p className="mt-2 max-w-[16rem] leading-snug text-ink-700">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function BeforeAfter() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-600">Antes e depois</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-ink-950 sm:text-5xl">O que muda no dia a dia da empresa.</h2>
        </Reveal>
        <div className="mt-12 grid gap-3">
          <div className="hidden grid-cols-2 gap-3 px-6 text-xs font-bold uppercase tracking-[0.14em] md:grid">
            <span className="text-ink-500">Hoje</span>
            <span className="text-gold-600">Com o ERP Divino</span>
          </div>
          {beforeAfter.map((r, i) => (
            <Reveal key={r.before} delay={(i % 3) as 0 | 1 | 2} className="grid overflow-hidden rounded-2xl border border-[#ded3c8] md:grid-cols-2">
              <div className="flex items-start gap-3 bg-paper-2/60 p-5 md:p-6">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-100 text-red-600">
                  <X className="size-3.5" strokeWidth={3} />
                </span>
                <p className="text-ink-700 line-through decoration-ink-300/70">{r.before}</p>
              </div>
              <div className="flex items-start gap-3 bg-white p-5 md:p-6">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <p className="font-medium text-ink-900">{r.after}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Cabeçalho "Recursos" e o painel Visão geral, logo depois do topo. */
export function Overview() {
  return (
    <section id="recursos" className="bg-white pt-20 pb-8 lg:pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-600">O que ele faz</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-ink-950 sm:text-5xl">A empresa funciona mesmo quando você não está lá.</h2>
          <p className="mt-4 text-lg text-ink-700">O ERP Divino faz o trabalho de um gerente: passa o serviço, cobra, confere e te avisa. Você acompanha tudo por esta tela.</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Para quem é">
            {segments.map((s) => (
              <li key={s} className="rounded-full border border-[#ded3c8] bg-paper px-3 py-1 text-sm font-medium text-ink-700">{s}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={1} className="mx-auto mt-14 max-w-5xl">
          <DashboardScreen />
        </Reveal>
      </div>
    </section>
  )
}

export function Showcases() {
  return (
    <section id="recursos-telas" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="space-y-28">
          {showcases.map((s, i) => {
            const Screen = screens[s.screen]
            const flip = i % 2 === 1
            return (
              <div key={s.id} id={`recurso-${s.id}`} className={`grid items-start gap-10 lg:gap-12 ${flip ? 'lg:grid-cols-[1.5fr_1fr]' : 'lg:grid-cols-[1fr_1.5fr]'}`}>
                <Reveal className={`lg:sticky lg:top-28 ${flip ? 'lg:order-2' : ''}`}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-gold-600">
                    <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {s.kicker}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-balance text-ink-950 sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-700">{s.text}</p>
                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-white">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        <span className="text-ink-800">{b}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={1} className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>
                  <Screen />
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Comparison() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-600">Comparativo</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-ink-950 sm:text-5xl">O que muda quando a empresa tem um gerente de olho.</h2>
        </Reveal>
        <Reveal delay={1} className="mt-12 overflow-hidden rounded-2xl border border-[#ded3c8] bg-white shadow-card">
          <div className="grid grid-cols-[1.6fr_1fr_1fr] items-end border-b border-[#ded3c8] bg-paper-2/60 text-xs font-bold uppercase tracking-wide sm:text-sm">
            <span className="p-4" />
            <span className="p-4 text-center text-ink-500">{comparison.columns[0]}</span>
            <span className="bg-gold-500 p-4 text-center text-white">{comparison.columns[1]}</span>
          </div>
          {comparison.rows.map((r) => (
            <div key={r} className="grid grid-cols-[1.6fr_1fr_1fr] items-center border-t border-[#ded3c8] text-sm first:border-t-0">
              <span className="p-4 font-medium text-ink-900">{r}</span>
              <span className="flex justify-center p-4">
                <X className="size-5 text-ink-300" />
              </span>
              <span className="flex justify-center bg-orange-50/70 p-4">
                <span className="grid size-6 place-items-center rounded-full bg-gold-500 text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              </span>
            </div>
          ))}
        </Reveal>
        <Reveal delay={2} className="mt-10 text-center">
          <Cta intent="trial" arrow className="px-7 py-4 text-base">
            {trial.cta}
          </Cta>
        </Reveal>
      </div>
    </section>
  )
}

export function Assistant() {
  return (
    <section id="assistente" className="bg-ink-950 py-24 text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-gold-400">{assistant.kicker}</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{assistant.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/75">{assistant.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {assistant.topics.map((t) => (
              <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-paper/85">{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={1} className="min-w-0">
          <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-white/10 bg-paper text-ink-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
            <div className="flex items-center gap-3 border-b border-[#ded3c8] bg-white px-4 py-3">
              <img src="/divino-assistente-azul.png" alt="" className="size-10 rounded-xl" />
              <div>
                <p className="text-sm font-bold">Assistente Divino</p>
                <p className="text-xs text-ink-500">Escolha um assunto</p>
              </div>
              <span className="ml-auto rounded-md bg-paper-2 px-1.5 py-0.5 text-[10px] font-medium text-ink-500">exemplo</span>
            </div>
            <div className="space-y-3 p-4">
              {assistant.chat.map((m, i) => (
                <div key={i} className={m.from === 'user' ? 'flex justify-end' : 'flex items-end gap-2'}>
                  {m.from === 'bot' && <img src="/divino-assistente-azul.png" alt="" className="size-7 shrink-0 rounded-lg" />}
                  <p className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-snug ${m.from === 'user' ? 'rounded-br-md bg-gold-500 font-semibold text-white' : 'rounded-bl-md border border-[#ded3c8] bg-white'}`}>{m.text}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Ponto', 'Tarefas', 'DRE e extratos', 'Motoboys'].map((t) => (
                  <span key={t} className="rounded-full border border-gold-500/40 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-gold-600">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
