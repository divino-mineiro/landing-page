// Landing de VENDA do plano Profissional (/pro e /profissional).
// Estrutura de conversão: oferta → dor → solução → tudo que vem → preço → prova → passos → dúvidas → formulário.
// Sem menu e sem links para o institucional: todo botão leva ao formulário desta página.
import { Check, ChevronDown, Plus, ShieldCheck, Smartphone, Users, X } from 'lucide-react'
import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { brand } from '../content'
import { Logo } from '../components/Header'
import { ContatoForm } from '../components/ContatoForm'
import { ProvaSocial } from '../components/ProvaSocial'
import { CmvScreen, MotoboysScreen, PontoScreen, TarefasScreen } from '../components/screens'
import { EscalaScreen } from '../components/screens3'
import { blocos, comparacao, dores, duvidas, hero, oferta, passos, tudoQueVem, type Bloco } from './pro'

const GRAD = 'bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_35%,#b8500f_62%,#0e1f3a_100%)]'
const ORIGEM = '/pro'

const telas: Record<Bloco['tela'], ComponentType> = {
  ponto: PontoScreen, tarefas: TarefasScreen, nota: CmvScreen, motoboys: MotoboysScreen, escala: EscalaScreen,
}

/** Botão de compra: sempre desce para o formulário desta página. */
function Comprar({ children, claro = false, className = '' }: { children: ReactNode; claro?: boolean; className?: string }) {
  return (
    <a href="#comprar"
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-bold tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
        claro ? 'bg-white text-gold-600 shadow-[0_14px_28px_-12px_rgba(0,0,0,.45)] hover:bg-orange-50' : 'bg-gold-500 text-white shadow-[0_14px_28px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713]'
      } ${className}`}>
      {children}
    </a>
  )
}

function Titulo({ sobre, titulo, texto, claro = false }: { sobre?: string; titulo: string; texto?: string; claro?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl px-5 text-center">
      {sobre && <p className={`text-sm font-bold ${claro ? 'text-orange-200' : 'text-gold-500'}`}>{sobre}</p>}
      <h2 className={`lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] ${claro ? 'text-white' : 'grad-text'}`}>{titulo}</h2>
      {texto && <p className={`mt-4 text-lg leading-relaxed ${claro ? 'text-white/85' : 'text-ink-700'}`}>{texto}</p>}
    </div>
  )
}

function Preco({ claro = false }: { claro?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-bold uppercase tracking-wider ${claro ? 'text-orange-100' : 'text-gold-600'}`}>1º mês</p>
      <p className="flex items-end gap-1">
        <span className="pb-2 text-xl font-bold">R$</span>
        <span className="lp-h text-7xl leading-none">{oferta.promo}</span>
      </p>
      <p className={`mt-2 text-sm ${claro ? 'text-white/85' : 'text-ink-500'}`}>
        Depois <b>R$ {oferta.preco}/mês</b> · {oferta.usuarios.toLowerCase()}
      </p>
    </div>
  )
}

/* 0. Barra de cima: só a marca e o botão. */
function Topo() {
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 8)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md ${rolou ? 'shadow-[0_1px_0_rgba(15,27,45,0.08)]' : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Logo href={null} />
        <div className="flex items-center gap-4">
          <span className="hidden text-sm font-semibold text-ink-700 md:block">1º mês por <b className="text-gold-600">R$ {oferta.promo}</b></span>
          <a href="#comprar" className="inline-flex min-h-10 items-center rounded-full bg-gold-500 px-5 text-sm font-bold text-white hover:bg-[#c55713]">Quero o {oferta.plano}</a>
        </div>
      </div>
    </header>
  )
}

/* 1. Abertura com a oferta. */
function Abertura() {
  return (
    <section className={`relative overflow-hidden ${GRAD} pt-24 text-white`}>
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-white/10" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 lg:grid-cols-[1.1fr_.9fr] lg:pb-24">
        <div className="pt-6">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold ring-1 ring-white/30">{hero.selo}</span>
          <h1 className="lp-h mt-5 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] text-balance">{hero.titulo}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{hero.texto}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Comprar claro>{hero.cta}</Comprar>
            <a href="#o-que-vem" className="inline-flex items-center gap-1 text-sm font-bold text-white/90 underline-offset-4 hover:underline">Ver tudo que vem no plano <ChevronDown className="size-4" /></a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            <li className="flex items-center gap-2"><Smartphone className="size-4" /> Celular, tablet e computador</li>
            <li className="flex items-center gap-2"><Users className="size-4" /> Até 15 usuários</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4" /> Cada pessoa vê só o que pode</li>
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <img src="/dupla-divino.webp" alt="A dupla do ERP Divino" width="1200" height="800" fetchPriority="high"
            className="block h-auto w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]" />
          <div className="relative mx-auto -mt-6 w-[86%] rounded-3xl bg-white p-6 text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] sm:w-[70%] lg:absolute lg:-bottom-4 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
            <Preco />
          </div>
        </div>
      </div>
    </section>
  )
}

/* 2. Dor. */
function Dor() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Titulo sobre="Isso te parece familiar?" titulo="Se a sua empresa ainda roda assim, você paga caro sem ver" />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {dores.map((d) => (
          <li key={d.dor} className="rounded-3xl bg-[#fff8f2] p-6 ring-1 ring-[#f6e3d2]">
            <p className="flex items-center gap-2 font-bold text-ink-900"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-red-100 text-red-600"><X className="size-4" strokeWidth={3} /></span>{d.dor}</p>
            <p className="mt-2 leading-relaxed text-ink-700">{d.custo}</p>
          </li>
        ))}
        <li className={`flex flex-col justify-center rounded-3xl ${GRAD} p-6 text-white`}>
          <p className="lp-h text-xl">Tudo isso cabe no {oferta.plano}.</p>
          <p className="mt-2 text-white/90">E o 1º mês sai por R$ {oferta.promo}.</p>
        </li>
      </ul>
    </section>
  )
}

/* 3. Solução: telas do sistema com o que cada parte faz. */
function Tela({ tela }: { tela: Bloco['tela'] }) {
  const S = telas[tela]
  return (
    <div className="relative h-72 overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#fff3e8,#ffe2c9)] shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db] sm:h-80">
      <div className="absolute inset-x-4 top-4 sm:inset-x-5 sm:top-5">
        <div className="pointer-events-none w-[125%] origin-top-left scale-[0.8] select-none" aria-hidden>
          <S />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#ffe2c9] to-transparent" />
    </div>
  )
}

function Solucao() {
  return (
    <section className="bg-[#fff8f2] py-20 sm:py-24">
      <Titulo sobre={`O que o ${oferta.plano} faz por você`} titulo="A rotina da empresa andando sem você precisar cobrar" texto="Telas do próprio sistema, com dados de exemplo." />
      <div className="mx-auto mt-14 max-w-6xl space-y-16 px-5 sm:space-y-20">
        {blocos.map((b, i) => (
          <article key={b.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className={i % 2 ? 'md:order-2' : ''}><Tela tela={b.tela} /></div>
            <div>
              <p className="text-sm font-bold text-gold-500">{b.kicker}</p>
              <h3 className="lp-h mt-2 text-2xl leading-tight text-ink-900 sm:text-3xl">{b.titulo}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-700">{b.texto}</p>
              <ul className="mt-5 space-y-2.5">
                {b.itens.map((it) => (
                  <li key={it} className="flex gap-2.5 text-ink-800">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-600"><Check className="size-3.5" strokeWidth={3} /></span>{it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 text-center"><Comprar>{hero.cta}</Comprar></div>
    </section>
  )
}

/* 4. Tudo que vem + comparação com o jeito de hoje. */
function Lista({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <div className="rounded-3xl bg-white p-7 shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]">
      <p className="lp-h text-lg text-ink-900">{titulo}</p>
      <ul className="mt-4 space-y-2.5">
        {itens.map((it) => (
          <li key={it} className="flex gap-2.5 text-sm leading-snug text-ink-800">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-600"><Check className="size-3.5" strokeWidth={3} /></span>{it}
          </li>
        ))}
      </ul>
    </div>
  )
}

function OQueVem() {
  return (
    <section id="o-que-vem" className="bg-white py-20 sm:py-24">
      <Titulo sobre={`Plano ${oferta.plano}`} titulo="Tudo que vem no plano" />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 px-5 md:grid-cols-2">
        <Lista titulo="O dia a dia da empresa" itens={tudoQueVem.basico} />
        <Lista titulo={`E o que só o ${oferta.plano} tem`} itens={tudoQueVem.pro} />
      </div>
      <div className="mx-auto mt-14 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl ring-1 ring-[#f1e6db]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff8f2]">
                <th className="p-4 text-left font-bold text-ink-900">Como fica</th>
                {comparacao.colunas.map((c, i) => <th key={c} className={`w-32 p-4 text-center font-bold sm:w-44 ${i ? 'bg-gold-500 text-white' : 'text-ink-700'}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {comparacao.linhas.map((l) => (
                <tr key={l} className="border-t border-[#f1e6db]">
                  <th scope="row" className="p-4 text-left font-medium text-ink-900">{l}</th>
                  <td className="p-4 text-center"><X className="mx-auto size-5 text-red-500" aria-label="Não" /></td>
                  <td className="bg-orange-50 p-4 text-center"><Check className="mx-auto size-5 text-leaf-500" strokeWidth={3} aria-label="Sim" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* 5. Preço com ancoragem. */
function Oferta() {
  return (
    <section className={`relative overflow-hidden ${GRAD} py-20 text-white sm:py-24`}>
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold text-orange-200">A oferta</p>
          <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem]">Comece pagando <span className="whitespace-nowrap">R$ {oferta.promo}</span> no primeiro mês</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            Depois são R$ {oferta.preco} por mês para até 15 usuários: cerca de <b>R$ {oferta.porPessoa} por pessoa</b>. Precisa de mais gente? {oferta.extra}.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-8 text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)]">
          <p className="lp-h text-2xl">ERP Divino {oferta.plano}</p>
          <div className="mt-5"><Preco /></div>
          <ul className="mt-6 space-y-2 text-sm text-ink-800">
            {['Ponto facial em 1 tablet', 'Tarefas com foto e ranking', 'Notas de compra com o preço de antes e agora', 'Motoboys, diaristas e freelancers', 'Extratos e fluxo de caixa'].map((t) => (
              <li key={t} className="flex gap-2"><Check className="size-4 shrink-0 text-leaf-500" strokeWidth={3} />{t}</li>
            ))}
          </ul>
          <Comprar className="mt-7 w-full">{hero.cta}</Comprar>
        </div>
      </div>
    </section>
  )
}

/* 6. Como começar. */
function Passos() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Titulo sobre="Como começar" titulo="Três passos e a equipe já está usando" />
      <ol className="mx-auto mt-12 grid max-w-5xl gap-6 px-5 md:grid-cols-3">
        {passos.map((p, i) => (
          <li key={p.titulo} className="rounded-3xl bg-[#fff8f2] p-7">
            <span className="lp-h grid size-11 place-items-center rounded-full bg-gold-500 text-lg text-white">{i + 1}</span>
            <p className="lp-h mt-4 text-lg text-ink-900">{p.titulo}</p>
            <p className="mt-2 leading-relaxed text-ink-700">{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* 7. Dúvidas. */
function Duvidas() {
  return (
    <section className="bg-[#fff8f2] py-20 sm:py-24">
      <Titulo sobre="Dúvidas" titulo="Antes de começar" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {duvidas.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-20px_rgba(14,31,58,.4)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-500 group-open:rotate-45"><Plus className="size-4" /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* 8. Formulário de compra. */
function Fechamento() {
  return (
    <section id="comprar" className={`relative overflow-hidden ${GRAD} py-20 text-white sm:py-24`}>
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="lp-h text-3xl leading-tight text-balance sm:text-5xl">Garanta o {oferta.plano} por <span className="whitespace-nowrap">R$ {oferta.promo}</span> no 1º mês</h2>
          <p className="mt-4 max-w-lg text-lg text-white/90">Preencha os seus dados. A nossa equipe responde para começar com a sua empresa.</p>
          <div className="mt-8 max-w-sm rounded-3xl bg-white/10 p-6 ring-1 ring-white/25"><Preco claro /></div>
        </div>
        <ContatoForm
          titulo={`Quero o plano ${oferta.plano}`}
          subtitulo="Leva menos de um minuto."
          botao={`Quero começar por R$ ${oferta.promo}`}
          assuntoFixo="Plano Profissional"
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
      setMostra(window.scrollY > 500 && topoForm > window.innerHeight * 0.6)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!mostra) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#f1e6db] bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
      <a href="#comprar" className="flex min-h-12 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-white">
        {oferta.plano} · 1º mês R$ {oferta.promo}
      </a>
    </div>
  )
}

function Rodape() {
  return (
    <footer className="bg-ink-950 py-8 pb-24 text-sm text-ink-300 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between">
        <Logo light href={null} />
        <nav className="flex gap-6" aria-label="Rodapé">
          <a href="/termos-de-uso" className="hover:text-paper">Termos de uso</a>
          <a href="/privacidade" className="hover:text-paper">Privacidade</a>
        </nav>
        <p>© {new Date().getFullYear()} {brand.name}</p>
      </div>
    </footer>
  )
}

export function VendaPro() {
  useEffect(() => { document.title = `${brand.name} ${oferta.plano} — 1º mês por R$ ${oferta.promo}` }, [])
  return (
    <div className="lp">
      <Topo />
      <main>
        <Abertura />
        <Dor />
        <Solucao />
        <OQueVem />
        <Oferta />
        <ProvaSocial />
        <Passos />
        <Duvidas />
        <Fechamento />
      </main>
      <Rodape />
      <BarraCelular />
    </div>
  )
}
