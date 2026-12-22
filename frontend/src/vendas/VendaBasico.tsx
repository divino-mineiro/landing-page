// Landing de VENDA do plano Básico (/basico). Briefing de 21/12/2026: 8 blocos, compra direta, sem teste grátis.
// Mesmo visual da /pro (laranja forte + azul-marinho), mas com preço cheio e o nome "Básico" à vista.
import { ArrowRight, Check, Minus, Plus, Receipt, ShieldCheck, ShoppingCart, TrendingUp, X, type LucideIcon } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { brand } from '../content'
import { Logo } from '../components/Header'
import { DashboardScreen } from '../components/screens'
import { BoletoModal, SolicitacoesMobile } from '../components/screens2'
import { abrirPreferencias, evento } from '../lib/consentimento'
import { linkCheckout } from '../lib/checkout'
import { LinhaLegal } from '../components/LinhaLegal'
import { abrirJuridico } from '../components/PoliticasJuridicas'
import { empresa } from '../lib/empresa'
import { ABRIR_LEGAL, TextoLegal, abrirLegal, type Legal } from './TextoLegal'
import { abas, cresceu, dores, duvidas, grupos, hero, oferta, passos, type Grupo } from './basico'

const GRAD = 'bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_35%,#b8500f_62%,#0e1f3a_100%)]'
const CREME = 'bg-[#fff8f2]'
// Pagamento do Básico no Asaas (a API cria o link). VITE_CHECKOUT_BASICO_URL, se preenchida, tem prioridade.
const COMPRAR = (import.meta.env.VITE_CHECKOUT_BASICO_URL ?? '').trim() || linkCheckout('basico')!
const aoComprar = () => evento('begin_checkout', { currency: 'BRL', value: Number(oferta.preco) })

const icones: Record<Grupo['id'], LucideIcon> = { contas: Receipt, compras: ShoppingCart, resultado: TrendingUp, equipe: ShieldCheck }

/** Pílula igual à da página inicial. */
function Pill({ href = COMPRAR, children, variant = 'solid', className = '' }: { href?: string; children: ReactNode; variant?: 'solid' | 'white' | 'outline' | 'outlineLight'; className?: string }) {
  const v = {
    solid: 'bg-gold-500 text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713]',
    white: 'bg-white text-gold-600 shadow-[0_12px_24px_-12px_rgba(0,0,0,.4)] hover:bg-orange-50',
    outline: 'border-2 border-gold-500 text-gold-600 hover:bg-orange-50',
    outlineLight: 'border-2 border-white/80 text-white hover:bg-white/10',
  }[variant]
  return (
    <a href={href} onClick={href === COMPRAR ? aoComprar : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 text-sm font-bold tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${v} ${className}`}>
      {children}
    </a>
  )
}

function Heading({ over, title, text, light = false }: { over?: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl px-5 text-center">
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

/** Botão principal da versão anterior: maiúsculo, com o preço dentro. */
function Contratar({ tom = 'marinho', className = '' }: { tom?: 'marinho' | 'laranja' | 'branco'; className?: string }) {
  const cor = {
    marinho: 'bg-ink-900 text-white hover:bg-[#1b3050] shadow-[0_16px_30px_-12px_rgba(14,31,58,.7)]',
    laranja: 'bg-gold-500 text-white hover:bg-[#c55713] shadow-[0_16px_30px_-12px_rgba(218,97,22,.8)]',
    branco: 'bg-white text-gold-600 hover:bg-orange-50 shadow-[0_16px_30px_-12px_rgba(0,0,0,.45)]',
  }[tom]
  return (
    <a href={COMPRAR} onClick={aoComprar}
      className={`group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-extrabold uppercase tracking-wide transition-[background-color,transform] active:scale-[0.97] sm:text-base ${cor} ${className}`}>
      Contratar o Básico
      <span className={`rounded-full px-2.5 py-1 leading-none ${tom === 'branco' ? 'bg-gold-500 text-white' : 'bg-white text-gold-600'}`}>R$ {oferta.preco}</span>
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

/** Selo redondo azul da versão anterior. */
function Selo({ className = '' }: { className?: string }) {
  return (
    <div className={`grid size-32 rotate-[-10deg] place-items-center rounded-full bg-ink-900 text-center text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] ring-8 ring-white/25 sm:size-40 ${className}`}>
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-orange-300 sm:text-xs">Básico</p>
        <p className="lp-h leading-none"><span className="align-top text-base">R$</span><span className="text-5xl sm:text-6xl">{oferta.preco}</span></p>
        <p className="mt-1 text-[10px] text-white/75 sm:text-[11px]">por mês · até {oferta.usuarios} pessoas</p>
      </div>
    </div>
  )
}

const Ok = () => <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-3" strokeWidth={3} /></span>

function Topo() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-[0_1px_0_rgba(15,27,45,0.08)] backdrop-blur-md">
      <div className="bg-ink-900 py-1.5 text-center text-xs font-bold tracking-wide text-white sm:text-sm">
        Plano Básico: <span className="text-orange-300">R$ {oferta.preco}/mês, sem fidelidade</span>
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Logo href={null} />
        <a href={COMPRAR} onClick={aoComprar} className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold-500 pl-4 pr-1.5 text-sm font-extrabold text-white hover:bg-[#c55713]">
          Contratar <span className="rounded-full bg-white px-2 py-1 leading-none text-gold-600">R$ {oferta.preco}</span><ArrowRight className="mr-1 size-4" />
        </a>
      </div>
    </header>
  )
}

/* 1. Topo (hero), igual ao da página inicial. */
function Abertura() {
  return (
    <section className={`relative overflow-hidden ${GRAD} pt-32 text-white`}>
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-white/10" />
      <div aria-hidden className="pointer-events-none absolute top-24 right-[-12rem] size-[30rem] rounded-full bg-white/[0.07]" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-2 px-5 lg:grid-cols-[1fr_1.05fr] lg:gap-6">
        <div className="pt-6 pb-2 lg:pt-10 lg:pb-28">
          <p className="inline-flex rounded-full bg-ink-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.14em]">{hero.selo}</p>
          <h1 className="lp-h mt-5 text-[clamp(2.4rem,5.4vw,4rem)] leading-[1.08] text-balance">O financeiro da sua empresa <span className="whitespace-nowrap text-ink-900">fora do caderno.</span></h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">{hero.texto}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Contratar />
            <Pill href="#preco" variant="outlineLight">Ver o que vem</Pill>
          </div>
          <p className="mt-4 text-sm text-white/85">Pix, boleto ou cartão · sem fidelidade</p>
        </div>
        <div className="relative mx-auto w-full max-w-[600px]">
          <div aria-hidden className="absolute inset-x-[6%] bottom-0 top-[12%] rounded-t-full bg-white/15 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]" />
          <img src="/dupla-divino.webp" alt="A dupla do ERP Divino, de braços cruzados, com a camisa da marca" width="1200" height="800" fetchPriority="high"
            className="relative block h-auto w-full [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]" />
          <img src="/mockup-pagamentos.webp" alt="Telas de boletos e Pix no notebook e no celular"
            className="bob absolute bottom-[2%] -left-[4%] w-[44%] drop-shadow-[0_18px_30px_rgba(0,0,0,.35)] sm:-left-[8%] lg:-left-[2%] xl:-left-[8%]" />
          <Selo className="absolute -right-[1%] bottom-[2%] sm:-right-[6%]" />
        </div>
      </div>
      <Wave fill="#0e1f3a" className="-mt-px" />
    </section>
  )
}

/* 2. Dores, com a resposta do Básico. */
function Dores() {
  return (
    <section className="bg-ink-900 pb-20 pt-6 sm:pb-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-sm font-bold text-orange-300">Isso acontece aí?</p>
        <h2 className="lp-h mt-2 text-3xl leading-tight text-balance text-white sm:text-[2.6rem]">Boleto virando juros, Pix sem anotação, <span className="grad-text">pedido perdido no WhatsApp</span></h2>
        <p className="mt-4 text-lg text-white/80">Se isso acontece aí, o Básico resolve.</p>
      </div>
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 px-5 sm:grid-cols-2">
        {dores.map((d) => (
          <li key={d.dor} className="rounded-3xl bg-white/[.06] p-6 ring-1 ring-white/10">
            <p className="flex items-center gap-3 font-bold text-white"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400"><X className="size-4" strokeWidth={3} /></span>{d.dor}</p>
            <p className="mt-3 flex gap-3 leading-relaxed text-white/80"><span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-4" strokeWidth={3} /></span>{d.resolve}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 text-center"><Contratar tom="laranja" /></div>
    </section>
  )
}

/* 3. Recursos: um cartão por grupo. */
function Recursos() {
  return (
    <section className={`${CREME} py-16 sm:py-24`}>
      <Heading over="O que vem no Básico" title="Organizado do jeito que o dono pensa a empresa" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-5 md:grid-cols-2">
        {grupos.map((g) => {
          const I = icones[g.id]
          return (
            <article key={g.id} className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-20px_rgba(14,31,58,.4)]">
              <div className="flex items-center gap-3">
                <span className={`grid size-12 place-items-center rounded-2xl ${GRAD} text-white`}><I className="size-6" /></span>
                <h3 className="lp-h text-2xl text-ink-900">{g.titulo}</h3>
              </div>
              <dl className="mt-5 space-y-4">
                {g.itens.map((it) => (
                  <div key={it.nome}>
                    <dt className="font-bold text-ink-900">{it.nome}</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-700">{it.texto}</dd>
                  </div>
                ))}
              </dl>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* 4. Telas: Visão geral, Boletos e Solicitações (dados de exemplo). */
function Moldura({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <figure>
      <div className={`relative h-80 overflow-hidden rounded-3xl ${GRAD} p-2 shadow-[0_26px_50px_-25px_rgba(14,31,58,.6)]`}>
        <div className="relative h-full overflow-hidden rounded-[1.25rem] bg-[#fff8f2]">{children}</div>
      </div>
      <figcaption className="mt-3 text-center font-bold text-ink-900">{titulo}</figcaption>
    </figure>
  )
}

function Telas() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Heading over="Telas do sistema" title="Veja como fica no sistema" text="Telas do próprio ERP Divino, com dados de exemplo. Funciona no computador e no celular." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 px-5 lg:grid-cols-[1.4fr_1fr_.8fr]">
        <Moldura titulo="Visão geral">
          <div className="absolute inset-x-3 top-3"><div aria-hidden className="pointer-events-none w-[154%] origin-top-left scale-[0.65] select-none"><DashboardScreen /></div></div>
        </Moldura>
        <Moldura titulo="Boletos">
          <div className="absolute inset-x-3 top-3"><div aria-hidden className="pointer-events-none w-[125%] origin-top-left scale-[0.8] select-none"><BoletoModal /></div></div>
        </Moldura>
        <Moldura titulo="Solicitações de compra">
          <div className="absolute inset-0 flex justify-center pt-3"><div aria-hidden className="pointer-events-none w-[260px] origin-top scale-[0.85] select-none"><SolicitacoesMobile /></div></div>
        </Moldura>
      </div>
    </section>
  )
}

/* 5. Preço. */
function PrecoBloco() {
  return (
    <section id="preco" className={`scroll-mt-20 ${CREME} py-16 sm:py-24`}>
      <Heading over="Preço" title="Um preço, sem surpresa" />
      <div className="mx-auto mt-12 max-w-4xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(14,31,58,.5)]">
          <div className={`grid gap-6 ${GRAD} p-7 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-9`}>
            <div>
              <p className="lp-h text-2xl">Básico</p>
              <p className="lp-h mt-1 leading-none"><span className="align-top text-2xl">R$</span><span className="text-7xl">{oferta.preco}</span><span className="text-xl text-white/80">/mês</span></p>
              <p className="mt-3 text-white/90">{oferta.usuarios} usuários inclusos · usuário extra R$ {oferta.extra}/mês</p>
              <p className="mt-1 text-white/90">Pix, boleto ou cartão · sem fidelidade</p>
            </div>
            <Contratar tom="marinho" className="w-full sm:w-auto" />
          </div>
          <div className="p-7 sm:p-9">
            <p className="font-bold text-ink-900">As {abas.length} abas liberadas no Básico</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
              {abas.map((a) => <li key={a} className="flex gap-2.5 text-[15px] text-ink-800"><Ok />{a}</li>)}
            </ul>
            <p className="mt-6 text-sm text-ink-700">Não inclui ponto dos funcionários, escala, estoque nem ficha técnica. Isso está no Profissional.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 6. Como começar. */
function Passos() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[30rem] rounded-full bg-gold-500/10" />
      <div className="relative">
        <Heading light over="Como começar" title="Cinco passos e a conta está pronta" text="A compra é direta: pagou, recebe o acesso." />
        <ol className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-5">
          {passos.map((p, i) => (
            <li key={p.titulo} className="rounded-3xl bg-white/[.06] p-6 ring-1 ring-white/10">
              <span className="lp-h grid size-11 place-items-center rounded-full bg-gold-500 text-lg text-white">{i + 1}</span>
              <p className="lp-h mt-4 text-lg">{p.titulo}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/85">{p.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-3xl px-5 text-center text-sm text-white/75">O link do e-mail "Criar minha conta" vale 48 horas. A mensalidade se renova todo mês pelo Asaas.</p>
      </div>
    </section>
  )
}

/* 7. Cresceu? */
function Valor({ v }: { v: string | boolean }) {
  if (typeof v === 'string') return <span className="font-bold">{v}</span>
  return v
    ? <Check className="mx-auto size-5 text-gold-500" strokeWidth={3} aria-label="Sim" />
    : <Minus className="mx-auto size-5 text-ink-300" strokeWidth={3} aria-label="Não" />
}

function Cresceu() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Heading over="Cresceu?" title="Precisa de ponto, estoque ou escala? O Profissional tem tudo do Básico e mais." />
      <div className="mx-auto mt-12 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-20px_rgba(14,31,58,.4)] ring-1 ring-[#f3e2d3]">
          <table className="w-full text-sm sm:text-base">
            <thead>
              <tr>
                <th className="p-4 text-left"><span className="sr-only">Item</span></th>
                <th className="w-24 bg-[#fff8f2] p-4 text-center font-bold text-ink-900 sm:w-36">Básico</th>
                <th className="w-28 bg-gold-500 p-4 text-center font-bold text-white sm:w-36">Profissional</th>
              </tr>
            </thead>
            <tbody>
              {cresceu.map((l) => (
                <tr key={l.item} className="border-t border-[#f3e2d3]">
                  <th scope="row" className="p-4 text-left font-semibold text-ink-900">{l.item}</th>
                  <td className="bg-[#fff8f2] p-4 text-center text-ink-900"><Valor v={l.b} /></td>
                  <td className="bg-orange-50 p-4 text-center text-ink-900"><Valor v={l.p} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 rounded-3xl bg-[#fff8f2] p-5 text-center leading-relaxed text-ink-800">
          Com 9 pessoas, o Básico sai por <b>R$ 217</b> (R$ {oferta.preco} + 4 × R$ {oferta.extra}). O Profissional custa <b>R$ {oferta.proPreco}</b> e já inclui {oferta.proUsuarios}.
        </p>
        <div className="mt-8 text-center"><Pill href="/pro" variant="outline">Ver o Profissional</Pill></div>
      </div>
    </section>
  )
}

/* 8. Dúvidas e fecho. */
function Duvidas() {
  return (
    <section className={`${CREME} py-16 sm:py-24`}>
      <Heading over="Dúvidas" title="Perguntas frequentes" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {duvidas.map((f) => (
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

function Fecho() {
  return (
    <section id="contratar" className={`relative overflow-hidden ${GRAD} py-16 text-center text-white sm:py-24`}>
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 size-[34rem] rounded-full bg-white/10" />
      <div className="relative mx-auto max-w-3xl px-5">
        <h2 className="lp-h text-[2.2rem] leading-[1.08] text-balance sm:text-5xl">Comece hoje, a conta fica pronta em minutos.</h2>
        <p className="lp-h mt-6 leading-none"><span className="align-top text-2xl">R$</span><span className="text-7xl">{oferta.preco}</span><span className="text-xl text-white/80">/mês</span></p>
        <p className="mt-3 text-white/90">{oferta.usuarios} usuários · Pix, boleto ou cartão · sem fidelidade</p>
        <Contratar tom="marinho" className="mt-8" />
      </div>
    </section>
  )
}

/* Botão fixo no celular (dica do briefing), some no fecho. */
function BarraCelular() {
  const [mostra, setMostra] = useState(false)
  useEffect(() => {
    const fim = document.getElementById('contratar')
    const f = () => setMostra(window.scrollY > 500 && (fim?.getBoundingClientRect().top ?? Infinity) > window.innerHeight * 0.6)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!mostra) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-ink-900 px-4 py-3 md:hidden">
      <a href={COMPRAR} onClick={aoComprar} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-500 text-sm font-extrabold uppercase tracking-wide text-white">Contratar por R$ {oferta.preco}/mês <ArrowRight className="size-4" /></a>
    </div>
  )
}

function Rodape() {
  return (
    <footer className="bg-ink-900 py-8 pb-24 text-sm text-ink-300 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between">
        <Logo light href={null} />
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Rodapé">
          <button type="button" onClick={() => abrirLegal('/termos-de-uso')} className="hover:text-paper">Termos de uso</button>
          <button type="button" onClick={() => abrirLegal('/privacidade')} className="hover:text-paper">Privacidade</button>
          <button type="button" onClick={abrirJuridico} className="hover:text-paper">Jurídico</button>
          <button type="button" onClick={abrirPreferencias} className="hover:text-paper">Cookies</button>
        </nav>
        <p><a href={`mailto:${empresa.email}`} className="hover:text-paper">{empresa.email}</a> · <span className="whitespace-nowrap">WhatsApp {empresa.telefone}</span></p>
      </div>
      <LinhaLegal className="mx-auto mt-6 max-w-6xl px-5" />
    </footer>
  )
}

export function VendaBasico() {
  useEffect(() => { document.title = `${brand.name} — Plano Básico por R$ ${oferta.preco}/mês` }, [])
  const [legal, setLegal] = useState<Legal | null>(null)
  useEffect(() => {
    const f = (e: Event) => setLegal((e as CustomEvent<Legal>).detail)
    window.addEventListener(ABRIR_LEGAL, f)
    return () => window.removeEventListener(ABRIR_LEGAL, f)
  }, [])
  return (
    <div className="lp">
      <Topo />
      <main>
        <Abertura />
        <Dores />
        <Recursos />
        <Telas />
        <PrecoBloco />
        <Passos />
        <Cresceu />
        <Duvidas />
        <Fecho />
      </main>
      <Rodape />
      <BarraCelular />
      <TextoLegal qual={legal} fechar={() => setLegal(null)} />
    </div>
  )
}
