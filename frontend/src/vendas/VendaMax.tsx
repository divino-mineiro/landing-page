// Landing de VENDA do Max (/max). Mesmo modelo da /pro: R$ 297/mês, até 25 usuários.
// O conteúdo sai de max.ts (plano Max em content.ts e cadastro do plano na API).
// Não leva ao site institucional.
import { ArrowRight, Check, ChevronDown, Plus, ShieldCheck, Smartphone, Users, X } from 'lucide-react'
import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { brand } from '../content'
import { Logo } from '../components/Header'
import { ContatoForm } from '../components/ContatoForm'
import { ProvaSocial } from '../components/ProvaSocial'
import { AuditoriaScreen, DreScreen, EvolucaoPrecosScreen, ImplantacaoScreen, TabletsScreen } from './telasMax'
import { abrirPreferencias, evento } from '../lib/consentimento'
import { LinhaLegal } from '../components/LinhaLegal'
import { abrirJuridico } from '../components/PoliticasJuridicas'
import { empresa } from '../lib/empresa'
import { ABRIR_LEGAL, TextoLegal, abrirLegal, type Legal } from './TextoLegal'
import { blocos, comparacao, dores, duvidas, hero, oferta, passos, tudo, type Bloco } from './max'
import { linkCheckout } from '../lib/checkout'

const LARANJA = 'bg-[#ec6a12]'
const LARANJA_GRAD = 'bg-[radial-gradient(120%_90%_at_15%_0%,#ffa53a_0%,#f27a14_40%,#dc5a0c_100%)]'
const MARINHO = 'bg-[#0e1f3a]'
const ORIGEM = '/max'
// Link de pagamento do gateway: o do Max na API do ERP (R$ 297/mês, recorrente).
const CHECKOUT = linkCheckout('max')!
// Botão de compra nunca leva ao formulário: vai ao gateway; até ele existir, ao WhatsApp com a mensagem pronta.
const WHATS = brand.whatsapp
  ? `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Olá! Quero assinar o ERP Divino Max por R$ ${oferta.preco} por mês.`)}`
  : ''
const COMPRAR = CHECKOUT || WHATS || '#comprar'
const EXTERNO = COMPRAR.startsWith('http')
// O pagamento abre na mesma aba (no celular, nova aba confunde e perde a volta para o site).
const alvo = EXTERNO && !CHECKOUT ? { target: '_blank', rel: 'noopener' } : {}
const aoComprar = () => evento(CHECKOUT ? 'begin_checkout' : 'generate_lead', { currency: 'BRL', value: Number(oferta.preco) })
// Botão principal: 7 dias grátis (cartão validado agora, 1ª mensalidade no 8º dia). Comprar direto fica como opção.
const TESTE = '/max/teste'
const aoTestar = () => evento('begin_checkout', { currency: 'BRL', value: 0, coupon: 'teste_7_dias' })

const telas: Record<Bloco['tela'], ComponentType> = {
  cmv: EvolucaoPrecosScreen, dre: DreScreen, ponto: TabletsScreen, auditoria: AuditoriaScreen, implantacao: ImplantacaoScreen,
}

/** Botão principal: leva ao teste grátis de 7 dias. */
function Comprar({ children, tom = 'marinho', className = '' }: { children: ReactNode; tom?: 'marinho' | 'branco' | 'laranja'; className?: string }) {
  const cor = {
    marinho: 'bg-[#0e1f3a] text-white hover:bg-[#1b3050] shadow-[0_16px_30px_-12px_rgba(14,31,58,.7)]',
    branco: 'bg-white text-[#dc5a0c] hover:bg-orange-50 shadow-[0_16px_30px_-12px_rgba(0,0,0,.45)]',
    laranja: 'bg-[#ec6a12] text-white hover:bg-[#d65c0c] shadow-[0_16px_30px_-12px_rgba(236,106,18,.8)]',
  }[tom]
  return (
    <a href={TESTE} onClick={aoTestar}
      className={`group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-8 py-4 text-base font-extrabold uppercase tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${cor} ${className}`}>
      {children}
      <span className={`rounded-lg px-2.5 py-1 text-sm leading-none ${tom === 'branco' ? 'bg-[#ec6a12] text-white' : 'bg-white text-[#dc5a0c]'}`}>R$ 0 hoje</span>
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

/** Selo redondo do preço, girado. */
function Selo({ className = '' }: { className?: string }) {
  return (
    <div className={`grid size-40 rotate-[-10deg] place-items-center rounded-full bg-[#0e1f3a] text-center text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] ring-8 ring-white/25 sm:size-44 ${className}`}>
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#ffb366]">Plano Max</p>
        <p className="lp-h leading-none"><span className="align-top text-lg">R$</span><span className="text-6xl">{oferta.preco}</span></p>
        <p className="mt-1 text-[11px] text-white/75">por mês</p>
      </div>
    </div>
  )
}

/* Faixa + barra de cima: laranja cheio, diferente do institucional. */
function Topo() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`${MARINHO} py-1.5 text-center text-xs font-bold tracking-wide text-white sm:text-sm`}>
        ERP Divino Max: <span className="text-[#ffb366]">7 dias grátis, depois R$ {oferta.preco}/mês</span>
      </div>
      <div className={`${LARANJA} shadow-[0_8px_24px_-12px_rgba(0,0,0,.4)]`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Logo light href={null} />
          <a href={TESTE} onClick={aoTestar} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-extrabold text-[#dc5a0c] hover:bg-orange-50">
            Testar grátis <span className="rounded-md bg-[#ec6a12] px-1.5 py-0.5 text-white">7 dias</span><ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </header>
  )
}

/* 1. Abertura. */
function Abertura() {
  return (
    <section className={`relative overflow-hidden ${LARANJA_GRAD} pt-28 text-white`}>
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 size-[36rem] rounded-full bg-[#0e1f3a]/15" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pb-14 lg:grid-cols-[1.15fr_.85fr] lg:pb-20">
        <div className="pt-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0e1f3a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.14em]">{hero.selo}</span>
          <h1 className="lp-h mt-6 text-[clamp(2.4rem,5.4vw,4rem)] leading-[1.04] text-balance">
            Saiba quanto a sua empresa lucra, <span className="whitespace-nowrap text-[#0e1f3a]">e por que.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/95">{hero.texto}</p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Comprar>Testar 7 dias grátis</Comprar>
            <a href="#o-que-vem" className="inline-flex items-center gap-1 text-sm font-bold text-white underline-offset-4 hover:underline">Ver tudo que vem <ChevronDown className="size-4" /></a>
          </div>
          <p className="mt-3 text-sm font-semibold text-white">
            <b className="text-base">7 dias grátis</b>, depois R$ {oferta.preco}/mês · até 25 usuários · usuário extra R$ 20
          </p>
          <p className="mt-1 text-sm text-white/85">
            Prefere assinar direto? <a href={COMPRAR} {...alvo} onClick={aoComprar} className="font-bold underline underline-offset-4">Comprar agora por R$ {oferta.preco}</a>
          </p>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white">
            <li className="flex items-center gap-2"><Smartphone className="size-4" /> Celular, tablet e computador</li>
            <li className="flex items-center gap-2"><Users className="size-4" /> Até 25 usuários</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4" /> Cada pessoa vê só o que pode</li>
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <img src="/dupla-divino.webp" alt="A dupla do ERP Divino" width="1200" height="800" fetchPriority="high"
            className="block h-auto w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]" />
          <Selo className="absolute -bottom-6 right-0 size-36! sm:-bottom-4 sm:-right-4" />
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="relative block h-10 w-full sm:h-14"><path d="M0 60V20c240 30 480 40 720 20S1200 0 1440 20v40z" fill="#0e1f3a" /></svg>
    </section>
  )
}

/* 2. Dor, no azul-marinho. */
function Dor() {
  return (
    <section className={`${MARINHO} pb-20 pt-10 sm:pb-24`}>
      <Titulo tom="escuro" sobre="Isso te parece familiar?" titulo={<>Se a sua empresa ainda roda assim, <span className="text-[#ff8a2b]">você paga caro sem ver</span></>} />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {dores.map((d) => (
          <li key={d.dor} className="rounded-2xl bg-white/[.06] p-6 ring-1 ring-white/10">
            <p className="flex items-center gap-3 font-extrabold text-white"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400"><X className="size-4" strokeWidth={3} /></span>{d.dor}</p>
            <p className="mt-3 leading-relaxed text-white/75">{d.custo}</p>
          </li>
        ))}
        <li className={`flex flex-col justify-center rounded-2xl ${LARANJA} p-6 text-white`}>
          <p className="lp-h text-2xl leading-tight">Tudo isso resolvido num sistema só.</p>
          <p className="mt-2 font-semibold text-white/90">Por R$ {oferta.preco} por mês.</p>
        </li>
      </ul>
      <div className="mt-12 text-center"><Comprar tom="laranja">Testar 7 dias grátis</Comprar></div>
    </section>
  )
}

/* 3. Solução: telas do sistema. */
function Tela({ tela }: { tela: Bloco['tela'] }) {
  const S = telas[tela]
  return (
    <div className={`relative h-72 overflow-hidden rounded-3xl ${LARANJA_GRAD} p-2 shadow-[0_26px_50px_-25px_rgba(220,90,12,.7)] sm:h-80`}>
      <div className="relative h-full overflow-hidden rounded-[1.25rem] bg-[#fff6ee]">
        <div className="absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4">
          <div className="pointer-events-none w-[125%] origin-top-left scale-[0.8] select-none" aria-hidden><S /></div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#fff6ee] to-transparent" />
      </div>
    </div>
  )
}

function Solucao() {
  return (
    <section className="bg-[#fff1e4] py-20 sm:py-24">
      <Titulo sobre="O que o Max traz" titulo="Os números da empresa na sua mão" texto="Telas do próprio sistema, com dados de exemplo." />
      <div className="mx-auto mt-14 max-w-6xl space-y-16 px-5 sm:space-y-20">
        {blocos.map((b, i) => (
          <article key={b.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className={i % 2 ? 'md:order-2' : ''}><Tela tela={b.tela} /></div>
            <div>
              <p className="flex items-center gap-3">
                <span className="lp-h text-5xl leading-none text-[#ec6a12]">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm font-extrabold uppercase tracking-[.14em] text-[#0e1f3a]">{b.kicker}</span>
              </p>
              <h3 className="lp-h mt-3 text-2xl leading-tight text-[#0e1f3a] sm:text-3xl">{b.titulo}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-700">{b.texto}</p>
              <ul className="mt-5 space-y-2.5">
                {b.itens.map((it) => (
                  <li key={it} className="flex gap-2.5 font-medium text-[#0e1f3a]">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md ${LARANJA} text-white`}><Check className="size-3.5" strokeWidth={3.5} /></span>{it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* 4. Tudo que você recebe (lista única) + preço. */
function OQueVem() {
  return (
    <section id="o-que-vem" className={`relative scroll-mt-24 overflow-hidden ${LARANJA_GRAD} py-20 text-white sm:py-24`}>
      <Titulo tom="escuro" sobre={`Tudo isso por R$ ${oferta.preco} por mês`} titulo="Tudo que você recebe" />
      <div className="mx-auto mt-12 max-w-5xl px-5">
        <div className="rounded-3xl bg-white p-6 text-[#0e1f3a] shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)] sm:p-10">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {tudo.map((it) => (
              <li key={it} className="flex gap-2.5 text-[15px] font-medium leading-snug">
                <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md ${LARANJA} text-white`}><Check className="size-3.5" strokeWidth={3.5} /></span>{it}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#0e1f3a] p-6 text-white sm:flex-row sm:p-8">
            <div className="text-center sm:text-left">
              <p className="text-sm font-extrabold uppercase tracking-widest text-[#ffb366]">Por mês</p>
              <p className="lp-h leading-none"><span className="align-top text-2xl">R$</span><span className="text-7xl">{oferta.preco}</span></p>
              <p className="mt-2 text-sm text-white/80">Até 25 usuários (cerca de R$ {oferta.porPessoa} por pessoa) · usuário extra R$ 20/mês</p>
            </div>
            <Comprar tom="laranja" className="w-full sm:w-auto">Testar 7 dias grátis</Comprar>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 5. Antes × depois. */
function Comparacao() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Titulo sobre="Antes × depois" titulo="O jeito de hoje contra o ERP Divino Max" />
      <div className="mx-auto mt-12 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl shadow-[0_26px_50px_-30px_rgba(14,31,58,.5)] ring-1 ring-[#f3e2d3]">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="bg-[#fff6ee] p-4 text-left font-extrabold text-[#0e1f3a]">Na prática</th>
                {comparacao.colunas.map((c, i) => <th key={c} className={`w-28 p-4 text-center font-extrabold sm:w-44 ${i ? `${LARANJA} text-white` : 'bg-[#fff6ee] text-ink-700'}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {comparacao.linhas.map((l) => (
                <tr key={l} className="border-t border-[#f3e2d3]">
                  <th scope="row" className="p-4 text-left font-semibold text-[#0e1f3a]">{l}</th>
                  <td className="p-4 text-center"><X className="mx-auto size-5 text-red-500" strokeWidth={3} aria-label="Não" /></td>
                  <td className="bg-[#fff1e4] p-4 text-center"><Check className="mx-auto size-5 text-[#ec6a12]" strokeWidth={3.5} aria-label="Sim" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* 6. Como começar, no azul-marinho. */
function Passos() {
  return (
    <section className={`${MARINHO} py-20 sm:py-24`}>
      <Titulo tom="escuro" sobre="Como começar" titulo="Três passos e a equipe já está usando" />
      <ol className="mx-auto mt-12 grid max-w-5xl gap-5 px-5 md:grid-cols-3">
        {passos.map((p, i) => (
          <li key={p.titulo} className="rounded-2xl bg-white/[.06] p-7 ring-1 ring-white/10">
            <span className={`lp-h grid size-12 place-items-center rounded-xl ${LARANJA} text-xl text-white`}>{i + 1}</span>
            <p className="lp-h mt-5 text-lg text-white">{p.titulo}</p>
            <p className="mt-2 leading-relaxed text-white/75">{p.texto}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 text-center"><Comprar tom="laranja">Testar 7 dias grátis</Comprar></div>
    </section>
  )
}

/* 7. Dúvidas. */
function Duvidas() {
  return (
    <section className="bg-[#fff1e4] py-20 sm:py-24">
      <Titulo sobre="Dúvidas" titulo="Antes de começar" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {duvidas.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-20px_rgba(220,90,12,.5)] ring-1 ring-[#f3e2d3]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#0e1f3a] [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${LARANJA} text-white group-open:rotate-45`}><Plus className="size-4" strokeWidth={3} /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* 8. Formulário. */
function Fechamento() {
  return (
    <section id="comprar" className={`relative scroll-mt-24 overflow-hidden ${LARANJA_GRAD} py-20 text-white sm:py-24`}>
      <div aria-hidden className="pointer-events-none absolute -left-40 -bottom-48 size-[34rem] rounded-full bg-[#0e1f3a]/15" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="lp-h text-[2.2rem] leading-[1.08] text-balance sm:text-5xl">Comece agora com o <span className="whitespace-nowrap">ERP Divino Max</span></h2>
          <p className="mt-4 max-w-lg text-lg text-white/95"><b>7 dias grátis</b>, depois R$ {oferta.preco}/mês, com até 25 usuários e implantação acompanhada.</p>
          <Comprar className="mt-8 w-full sm:w-auto">Testar 7 dias grátis</Comprar>
          <p className="mt-3 text-sm text-white/85">ou <a href={COMPRAR} {...alvo} onClick={aoComprar} className="font-bold underline underline-offset-4">assine direto por R$ {oferta.preco}/mês</a></p>
          <Selo className="mt-10 hidden md:grid" />
        </div>
        <ContatoForm
          titulo="Ficou com alguma dúvida antes de comprar?"
          subtitulo="Mande a sua pergunta e a nossa equipe responde."
          botao="Enviar dúvida"
          assuntoFixo="Plano Max"
          origem={ORIGEM}
        />
      </div>
    </section>
  )
}

/* Botão fixo no celular, some quando o formulário aparece. */
function BarraCelular() {
  const [mostra, setMostra] = useState(false)
  useEffect(() => {
    const alvo = document.getElementById('comprar')
    const f = () => {
      const topoForm = alvo?.getBoundingClientRect().top ?? Infinity
      setMostra(window.scrollY > 500 && topoForm > window.innerHeight * 0.35)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!mostra) return null
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 ${MARINHO} px-4 py-3 md:hidden`}>
      <a href={TESTE} onClick={aoTestar} className={`flex min-h-12 items-center justify-center gap-2 rounded-xl ${LARANJA} text-sm font-extrabold uppercase tracking-wide text-white`}>
        Testar 7 dias grátis <ArrowRight className="size-4" />
      </a>
    </div>
  )
}

function Rodape() {
  return (
    <footer className={`${MARINHO} border-t border-white/10 py-8 pb-24 text-sm text-ink-300 md:pb-8`}>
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

export function VendaMax() {
  useEffect(() => { document.title = `${brand.name} Max — R$ ${oferta.preco} por mês` }, [])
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
        <Dor />
        <Solucao />
        <OQueVem />
        <Comparacao />
        <ProvaSocial />
        <Passos />
        <Duvidas />
        <Fechamento />
      </main>
      <Rodape />
      <BarraCelular />
      <TextoLegal qual={legal} fechar={() => setLegal(null)} />
    </div>
  )
}
