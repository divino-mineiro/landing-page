// Landing de VENDA do plano Básico (/basico). Briefing de 21/12/2026: 8 blocos, compra direta, sem teste grátis.
// Mesmo visual da /pro (laranja forte + azul-marinho), mas com preço cheio e o nome "Básico" à vista.
import { ArrowRight, Check, Minus, Plus, Receipt, ShieldCheck, ShoppingCart, Smartphone, TrendingUp, Users, X, type LucideIcon } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { brand } from '../content'
import { Logo } from '../components/Header'
import { DashboardScreen } from '../components/screens'
import { BoletoModal, SolicitacoesMobile } from '../components/screens2'
import { abrirPreferencias, evento } from '../lib/consentimento'
import { linkCheckout } from '../lib/checkout'
import { ABRIR_LEGAL, TextoLegal, abrirLegal, type Legal } from './TextoLegal'
import { abas, cresceu, dores, duvidas, grupos, hero, oferta, passos, type Grupo } from './basico'

const LARANJA = 'bg-[#ec6a12]'
const LARANJA_GRAD = 'bg-[radial-gradient(120%_90%_at_15%_0%,#ffa53a_0%,#f27a14_40%,#dc5a0c_100%)]'
const MARINHO = 'bg-[#0e1f3a]'
// Pagamento do Básico no Asaas (a API cria o link). VITE_CHECKOUT_BASICO_URL, se preenchida, tem prioridade.
const COMPRAR = (import.meta.env.VITE_CHECKOUT_BASICO_URL ?? '').trim() || linkCheckout('basico')!
const aoComprar = () => evento('begin_checkout', { currency: 'BRL', value: Number(oferta.preco) })

const icones: Record<Grupo['id'], LucideIcon> = { contas: Receipt, compras: ShoppingCart, resultado: TrendingUp, equipe: ShieldCheck }

function Contratar({ tom = 'marinho', className = '' }: { tom?: 'marinho' | 'branco' | 'laranja'; className?: string }) {
  const cor = {
    marinho: 'bg-[#0e1f3a] text-white hover:bg-[#1b3050] shadow-[0_16px_30px_-12px_rgba(14,31,58,.7)]',
    branco: 'bg-white text-[#dc5a0c] hover:bg-orange-50 shadow-[0_16px_30px_-12px_rgba(0,0,0,.45)]',
    laranja: 'bg-[#ec6a12] text-white hover:bg-[#d65c0c] shadow-[0_16px_30px_-12px_rgba(236,106,18,.8)]',
  }[tom]
  return (
    <a href={COMPRAR} onClick={aoComprar}
      className={`group inline-flex min-h-14 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-extrabold uppercase tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${cor} ${className}`}>
      Contratar o Básico
      <span className={`rounded-lg px-2.5 py-1 text-lg leading-none ${tom === 'branco' ? 'bg-[#ec6a12] text-white' : 'bg-white text-[#dc5a0c]'}`}>R$ {oferta.preco}</span>
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

function Titulo({ sobre, titulo, texto, tom = 'claro' }: { sobre?: string; titulo: ReactNode; texto?: string; tom?: 'claro' | 'escuro' }) {
  const escuro = tom === 'escuro'
  return (
    <div className="mx-auto max-w-3xl px-5 text-center">
      {sobre && <p className={`inline-block rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-[.18em] ${escuro ? 'bg-white/15 text-white' : 'bg-[#ec6a12] text-white'}`}>{sobre}</p>}
      <h2 className={`lp-h mt-4 text-[2rem] leading-[1.1] text-balance sm:text-5xl ${escuro ? 'text-white' : 'text-[#0e1f3a]'}`}>{titulo}</h2>
      {texto && <p className={`mt-4 text-lg leading-relaxed ${escuro ? 'text-white/85' : 'text-ink-700'}`}>{texto}</p>}
    </div>
  )
}

function Preco({ claro = false }: { claro?: boolean }) {
  return (
    <p className="lp-h leading-none">
      <span className="align-top text-2xl">R$</span><span className="text-7xl">{oferta.preco}</span>
      <span className={`text-xl ${claro ? 'text-white/75' : 'text-ink-500'}`}>/mês</span>
    </p>
  )
}

function Topo() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`${MARINHO} py-1.5 text-center text-xs font-bold tracking-wide text-white sm:text-sm`}>
        Plano Básico: <span className="text-[#ffb366]">R$ {oferta.preco}/mês, sem fidelidade</span>
      </div>
      <div className={`${LARANJA} shadow-[0_8px_24px_-12px_rgba(0,0,0,.4)]`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Logo light href={null} />
          <a href={COMPRAR} onClick={aoComprar} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-extrabold text-[#dc5a0c] hover:bg-orange-50">
            Contratar <span className="rounded-md bg-[#ec6a12] px-1.5 py-0.5 text-white">R$ {oferta.preco}</span><ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </header>
  )
}

function Selo({ className = '' }: { className?: string }) {
  return (
    <div className={`grid size-40 rotate-[-10deg] place-items-center rounded-full bg-[#0e1f3a] text-center text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] ring-8 ring-white/25 sm:size-44 ${className}`}>
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#ffb366]">Básico</p>
        <p className="lp-h leading-none"><span className="align-top text-lg">R$</span><span className="text-6xl">{oferta.preco}</span></p>
        <p className="mt-1 text-[11px] text-white/75">por mês · até {oferta.usuarios} pessoas</p>
      </div>
    </div>
  )
}

/* 1. Topo (hero). */
function Abertura() {
  return (
    <section className={`relative overflow-hidden ${LARANJA_GRAD} pt-28 text-white`}>
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 size-[36rem] rounded-full bg-[#0e1f3a]/15" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 lg:grid-cols-[1.05fr_.95fr] lg:pb-20">
        <div className="pt-8">
          <span className="inline-flex rounded-full bg-[#0e1f3a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.14em]">{hero.selo}</span>
          <h1 className="lp-h mt-6 text-[clamp(2.4rem,5.4vw,4rem)] leading-[1.04] text-balance">O financeiro da sua empresa <span className="whitespace-nowrap text-[#0e1f3a]">fora do caderno.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/95">{hero.texto}</p>
          <div className="mt-9 flex flex-col items-start gap-3">
            <Contratar />
            <p className="text-sm font-semibold">Pix, boleto ou cartão · sem fidelidade</p>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <li className="flex items-center gap-2"><Smartphone className="size-4" /> Celular, tablet e computador</li>
            <li className="flex items-center gap-2"><Users className="size-4" /> Até {oferta.usuarios} usuários</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4" /> Cada pessoa vê só o que pode</li>
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <img src="/mockup-pagamentos.webp" alt="" aria-hidden
            className="bob absolute -left-[6%] bottom-[6%] w-[46%] drop-shadow-[0_18px_24px_rgba(14,31,58,.35)]" />
          <img src="/dupla-divino.webp" alt="A dupla do ERP Divino" width="1200" height="800" fetchPriority="high"
            className="relative block h-auto w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]" />
          <Selo className="absolute -bottom-6 right-0 size-36! sm:-bottom-4 sm:-right-4" />
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="relative block h-10 w-full sm:h-14"><path d="M0 60V20c240 30 480 40 720 20S1200 0 1440 20v40z" fill="#0e1f3a" /></svg>
    </section>
  )
}

/* 2. Dores, com a resposta do Básico em cada uma. */
function Dores() {
  return (
    <section className={`${MARINHO} pb-20 pt-10 sm:pb-24`}>
      <Titulo tom="escuro" sobre="Isso te parece familiar?" titulo={<>Boleto virando juros, Pix sem anotação, <span className="text-[#ff8a2b]">pedido perdido no WhatsApp</span></>}
        texto="Se isso acontece aí, o Básico resolve." />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 px-5 sm:grid-cols-2">
        {dores.map((d) => (
          <li key={d.dor} className="rounded-2xl bg-white/[.06] p-6 ring-1 ring-white/10">
            <p className="flex items-center gap-3 font-extrabold text-white"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400"><X className="size-4" strokeWidth={3} /></span>{d.dor}</p>
            <p className="mt-3 flex gap-3 leading-relaxed text-white/80"><span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${LARANJA} text-white`}><Check className="size-4" strokeWidth={3} /></span>{d.resolve}</p>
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
    <section className="bg-[#fff1e4] py-20 sm:py-24">
      <Titulo sobre="O que vem no Básico" titulo="Organizado do jeito que o dono pensa a empresa" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-5 md:grid-cols-2">
        {grupos.map((g) => {
          const I = icones[g.id]
          return (
            <article key={g.id} className="rounded-3xl bg-white p-7 shadow-[0_20px_40px_-28px_rgba(220,90,12,.6)] ring-1 ring-[#f3e2d3]">
              <div className="flex items-center gap-3">
                <span className={`grid size-12 place-items-center rounded-2xl ${LARANJA} text-white`}><I className="size-6" /></span>
                <h3 className="lp-h text-2xl text-[#0e1f3a]">{g.titulo}</h3>
              </div>
              <dl className="mt-5 space-y-4">
                {g.itens.map((it) => (
                  <div key={it.nome}>
                    <dt className="font-extrabold text-[#0e1f3a]">{it.nome}</dt>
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
function Moldura({ titulo, children, altura = 'h-80' }: { titulo: string; children: ReactNode; altura?: string }) {
  return (
    <figure>
      <div className={`relative ${altura} overflow-hidden rounded-3xl ${LARANJA_GRAD} p-2 shadow-[0_26px_50px_-25px_rgba(220,90,12,.7)]`}>
        <div className="relative h-full overflow-hidden rounded-[1.25rem] bg-[#fff6ee]">{children}</div>
      </div>
      <figcaption className="mt-3 text-center font-extrabold text-[#0e1f3a]">{titulo}</figcaption>
    </figure>
  )
}

function Telas() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Titulo sobre="Telas do sistema" titulo="Veja como fica no sistema" texto="Telas do próprio ERP Divino, com dados de exemplo. Funciona no computador e no celular." />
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
    <section id="preco" className={`relative scroll-mt-20 overflow-hidden ${LARANJA_GRAD} py-20 text-white sm:py-24`}>
      <Titulo tom="escuro" sobre="Preço" titulo="Um preço, sem surpresa" />
      <div className="mx-auto mt-12 max-w-4xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white text-[#0e1f3a] shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)]">
          <div className="grid gap-6 bg-[#0e1f3a] p-7 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
            <div>
              <p className="lp-h text-2xl">Básico</p>
              <Preco claro />
              <p className="mt-3 text-white/85">{oferta.usuarios} usuários inclusos · usuário extra R$ {oferta.extra}/mês</p>
              <p className="mt-1 text-white/85">Pix, boleto ou cartão · sem fidelidade</p>
            </div>
            <Contratar tom="laranja" className="w-full sm:w-auto" />
          </div>
          <div className="p-7 sm:p-9">
            <p className="font-extrabold">As {abas.length} abas liberadas no Básico</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
              {abas.map((a) => (
                <li key={a} className="flex gap-2.5 text-[15px] font-medium">
                  <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md ${LARANJA} text-white`}><Check className="size-3.5" strokeWidth={3.5} /></span>{a}
                </li>
              ))}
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
    <section className={`${MARINHO} py-20 sm:py-24`}>
      <Titulo tom="escuro" sobre="Como começar" titulo="Cinco passos e a conta está pronta" texto="A compra é direta: pagou, recebe o acesso." />
      <ol className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-5">
        {passos.map((p, i) => (
          <li key={p.titulo} className="rounded-2xl bg-white/[.06] p-6 ring-1 ring-white/10">
            <span className={`lp-h grid size-11 place-items-center rounded-xl ${LARANJA} text-lg text-white`}>{i + 1}</span>
            <p className="lp-h mt-4 text-lg text-white">{p.titulo}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{p.texto}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-8 max-w-3xl px-5 text-center text-sm text-white/70">O link do e-mail "Criar minha conta" vale 48 horas. A mensalidade se renova todo mês pelo Asaas.</p>
    </section>
  )
}

/* 7. Cresceu? */
function Valor({ v }: { v: string | boolean }) {
  if (typeof v === 'string') return <span className="font-extrabold">{v}</span>
  return v
    ? <Check className="mx-auto size-5 text-[#ec6a12]" strokeWidth={3.5} aria-label="Sim" />
    : <Minus className="mx-auto size-5 text-ink-300" strokeWidth={3} aria-label="Não" />
}

function Cresceu() {
  return (
    <section className="bg-[#fff1e4] py-20 sm:py-24">
      <Titulo sobre="Cresceu?" titulo="Precisa de ponto, estoque ou escala? O Profissional tem tudo do Básico e mais." />
      <div className="mx-auto mt-12 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_26px_50px_-30px_rgba(14,31,58,.5)] ring-1 ring-[#f3e2d3]">
          <table className="w-full text-sm sm:text-base">
            <thead>
              <tr>
                <th className="p-4 text-left font-extrabold text-[#0e1f3a]"><span className="sr-only">Item</span></th>
                <th className="w-24 bg-[#fff6ee] p-4 text-center font-extrabold text-[#0e1f3a] sm:w-36">Básico</th>
                <th className={`w-28 p-4 text-center font-extrabold text-white sm:w-36 ${LARANJA}`}>Profissional</th>
              </tr>
            </thead>
            <tbody>
              {cresceu.map((l) => (
                <tr key={l.item} className="border-t border-[#f3e2d3]">
                  <th scope="row" className="p-4 text-left font-semibold text-[#0e1f3a]">{l.item}</th>
                  <td className="bg-[#fff6ee] p-4 text-center text-[#0e1f3a]"><Valor v={l.b} /></td>
                  <td className="bg-[#fff1e4] p-4 text-center text-[#0e1f3a]"><Valor v={l.p} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 rounded-2xl bg-white p-5 text-center leading-relaxed text-[#0e1f3a] ring-1 ring-[#f3e2d3]">
          Com 9 pessoas, o Básico sai por <b>R$ 217</b> (R$ {oferta.preco} + 4 × R$ {oferta.extra}). O Profissional custa <b>R$ {oferta.proPreco}</b> e já inclui {oferta.proUsuarios}.
        </p>
        <div className="mt-8 text-center">
          <a href="/pro" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#0e1f3a] px-6 font-extrabold text-white hover:bg-[#1b3050]">Ver o Profissional <ArrowRight className="size-4" /></a>
        </div>
      </div>
    </section>
  )
}

/* 8. Dúvidas e fecho. */
function Duvidas() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Titulo sobre="Dúvidas" titulo="Antes de contratar" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {duvidas.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-[#fff6ee] px-6 py-5 ring-1 ring-[#f3e2d3]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#0e1f3a] [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${LARANJA} text-white transition-transform group-open:rotate-45`}><Plus className="size-4" strokeWidth={3} /></span>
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
    <section id="contratar" className={`relative overflow-hidden ${LARANJA_GRAD} py-20 text-center text-white sm:py-24`}>
      <div aria-hidden className="pointer-events-none absolute -left-40 -bottom-48 size-[34rem] rounded-full bg-[#0e1f3a]/15" />
      <div className="relative mx-auto max-w-3xl px-5">
        <h2 className="lp-h text-[2.2rem] leading-[1.08] text-balance sm:text-5xl">Comece hoje, a conta fica pronta em minutos.</h2>
        <div className="mt-6"><Preco claro /></div>
        <p className="mt-3 text-white/90">{oferta.usuarios} usuários · Pix, boleto ou cartão · sem fidelidade</p>
        <Contratar className="mt-8 w-full sm:w-auto" />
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
    <div className={`fixed inset-x-0 bottom-0 z-40 ${MARINHO} px-4 py-3 md:hidden`}>
      <a href={COMPRAR} onClick={aoComprar} className={`flex min-h-12 items-center justify-center gap-2 rounded-xl ${LARANJA} text-sm font-extrabold uppercase tracking-wide text-white`}>
        Contratar por R$ {oferta.preco}/mês <ArrowRight className="size-4" />
      </a>
    </div>
  )
}

function Rodape() {
  return (
    <footer className={`${MARINHO} border-t border-white/10 py-8 pb-24 text-sm text-ink-300 md:pb-8`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between">
        <Logo light href={null} />
        <nav className="flex gap-6" aria-label="Rodapé">
          <button type="button" onClick={() => abrirLegal('/termos-de-uso')} className="hover:text-paper">Termos de uso</button>
          <button type="button" onClick={() => abrirLegal('/privacidade')} className="hover:text-paper">Privacidade</button>
          <button type="button" onClick={abrirPreferencias} className="hover:text-paper">Cookies</button>
        </nav>
        <p>© {new Date().getFullYear()} {brand.name} · <a href={`mailto:${brand.email}`} className="hover:text-paper">{brand.email}</a></p>
      </div>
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
