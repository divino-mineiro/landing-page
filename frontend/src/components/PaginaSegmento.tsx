// Páginas /para-quem/<negócio>: uma para cada item do menu "Para quem é" (restaurantes, delivery, academias...).
// Fala com o dono daquele negócio: as dores do dia a dia, como o ERP Divino resolve, um dia de uso e o plano indicado.
import { useEffect } from 'react'
import { ArrowRight, Bike, CalendarDays, ChartNoAxesCombined, ChefHat, Check, ClipboardCheck, FileClock, HandCoins, Info, Megaphone, Package, QrCode, Receipt, ScanFace, ShieldCheck, ShoppingCart, Tags, Trophy, UserCog, Wrench } from 'lucide-react'
import { Header } from './Header'
import { Footer } from './Footer'
import { Cta } from './Cta'
import { negocios, type Icone, type Negocio } from '../lib/segmentos'

const icones: Record<Icone, typeof Check> = {
  ponto: ScanFace, escala: CalendarDays, tarefas: ClipboardCheck, cmv: Tags, ficha: ChefHat, estoque: Package, motoboy: Bike,
  diarista: HandCoins, contas: Receipt, compras: ShoppingCart, perfis: ShieldCheck, auditoria: FileClock, mural: Megaphone,
  dre: ChartNoAxesCombined, pix: QrCode, ranking: Trophy, prestadores: Wrench, marcas: UserCog,
}
const linkPlano: Record<Negocio['plano']['nome'], string> = {
  Básico: '/basico', Profissional: '/pro', Max: '/max', Customer: '/montar-plano',
}

export function PaginaSegmento({ negocio: n }: { negocio: Negocio }) {
  useEffect(() => { document.title = `ERP Divino para ${n.nome.toLowerCase()}` }, [n.nome])
  const outros = negocios.filter((o) => o.slug !== n.slug)

  return (
    <>
      <Header />
      <main className="bg-paper pt-16 xl:pt-20">
        {/* Topo */}
        <section className="overflow-hidden border-b border-ink-900/10 bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-gold-600">{n.grupo} · {n.nome}</p>
              <h1 className="lp-h mt-3 text-4xl leading-[1.08] text-ink-900 sm:text-5xl">{n.titulo}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">{n.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Cta href="/contratar" arrow className="!rounded-full px-6 py-3">Ver os planos</Cta>
                <a href="/demonstracao" className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-6 py-3 font-semibold text-ink-900 hover:border-ink-900/40">Ver o sistema por dentro</a>
              </div>
            </div>
            {/* O sistema em uso nesse tipo de negócio. */}
            <figure className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_30%,#ffd9b0,transparent_65%)]" aria-hidden />
              <img src={`/segmentos/${n.slug}.webp`} alt={n.imagemAlt} width={1200} height={800} fetchPriority="high"
                className="relative aspect-[3/2] w-full rounded-[2rem] bg-orange-50 object-cover shadow-[0_30px_60px_-30px_rgba(14,31,58,.55)] ring-1 ring-[#f1e6db]" />
            </figure>
          </div>
        </section>

        {/* Dor → solução */}
        <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <h2 className="lp-h text-3xl text-ink-900 sm:text-4xl">Por que o ERP Divino ajuda {n.noSeu}</h2>
          <p className="mt-3 max-w-2xl text-ink-700">Os problemas que aparecem todo dia e o que o sistema faz com cada um.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {n.dores.map((d) => {
              const Icone = icones[d.icone]
              return (
                <div key={d.dor} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-[#f1e6db] shadow-[0_20px_45px_-30px_rgba(14,31,58,.35)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-orange-50 text-gold-500"><Icone className="size-6" /></span>
                  <p className="mt-4 text-[15px] font-semibold italic text-ink-500">“{d.dor}”</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-900">{d.solucao}</p>
                </div>
              )
            })}
          </div>
          {n.observacao && (
            <p className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl bg-white px-5 py-4 text-[15px] text-ink-700 ring-1 ring-[#f1e6db]"><Info className="mt-0.5 size-5 shrink-0 text-gold-500" />{n.observacao}</p>
          )}
        </section>

        {/* Um dia com o ERP */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="lp-h text-3xl text-ink-900 sm:text-4xl">Um dia {n.noSeu} com o ERP Divino</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-4">
              {n.dia.map((m, i) => (
                <li key={m.quando} className="rounded-3xl bg-paper p-6">
                  <span className="grid size-9 place-items-center rounded-full bg-gold-500 text-sm font-extrabold text-white">{i + 1}</span>
                  <p className="mt-4 font-bold text-ink-900">{m.quando}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{m.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Abas e plano indicado */}
        <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="lp-h text-3xl text-ink-900">As abas que mais ajudam {n.noSeu}</h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {n.abas.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 ring-1 ring-[#f1e6db]"><Check className="size-4 text-gold-500" />{a}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-ink-950 p-7 text-paper">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-gold-400">Plano indicado</p>
              <p className="lp-h mt-2 text-3xl">{n.plano.nome}</p>
              <p className="mt-3 leading-relaxed text-ink-300">{n.plano.motivo}</p>
              <a href={linkPlano[n.plano.nome]} className="mt-6 inline-flex items-center gap-2 font-bold text-gold-400 hover:text-paper">Conhecer o {n.plano.nome} <ArrowRight className="size-4" /></a>
            </div>
          </div>
        </section>

        {/* Fecho */}
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <div className="rounded-[28px] bg-white p-8 ring-1 ring-[#f1e6db] sm:p-12">
            <h2 className="lp-h text-3xl text-ink-900">Seu negócio é diferente?</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-700">O ERP Divino serve para qualquer empresa que tem gente trabalhando junto. No plano Customer você monta o sistema só com as abas que vai usar.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Cta href="/montar-plano" arrow className="!rounded-full px-6 py-3">Monte seu plano</Cta>
              <a href="/#contato" className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-6 py-3 font-semibold text-ink-900 hover:border-ink-900/40">Falar com a equipe</a>
            </div>
            <p className="mt-10 text-sm font-bold text-ink-500">Veja também</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {outros.map((o) => <li key={o.slug}><a href={`/para-quem/${o.slug}`} className="text-[15px] font-semibold text-ink-700 hover:text-gold-600">{o.nome}</a></li>)}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
