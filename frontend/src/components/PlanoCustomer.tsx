import { ArrowRight, Check, Crown, Users } from 'lucide-react'
import { exclusivos, funcoesSistema, grupos, USUARIOS_GRATIS } from '../lib/montarPlano'

const BOTAO = 'inline-flex items-center justify-center gap-1.5 rounded-2xl px-6 py-3.5 text-[15px] font-extrabold transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9b2f]'

/** Aba "Customer" da /contratar: os serviços exclusivos e as funções que dá para escolher em /montar-plano. */
export function PlanoCustomer({ descricao, cta }: { descricao?: string; cta: string }) {
  return (
    <div className="relative mt-24 md:mt-28">
      <img src="/dupla-divino.webp" alt="" aria-hidden width={1200} height={800}
        className="pointer-events-none absolute -top-[92px] left-3 z-0 w-[190px] select-none [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] md:-top-[118px] md:left-4 md:w-[240px]" />

      <section className="relative z-10 rounded-[26px] border-[3px] border-[#f2c94c] bg-[linear-gradient(160deg,#16304f,#0b2238_60%,#1d2a3a)] p-6 shadow-[0_24px_60px_-20px_rgba(242,201,76,.45)] md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#f2c94c]">Customer <span className="ml-1 text-base font-semibold text-[#a9b8d1]">· sob consulta</span></h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#c9d5e8]">{descricao}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm font-semibold text-[#cfe3ff]"><Users className="size-4 text-[#7cb8ff]" /> {USUARIOS_GRATIS} usuários grátis · pacotes de 25 ou 50 usuários</p>
          </div>
          <a href="/montar-plano" className={`${BOTAO} w-full bg-[#f2c94c] text-[#2b1f00] shadow-[0_10px_24px_-10px_rgba(242,201,76,.8)] hover:bg-[#f5d466] md:w-auto`}>{cta} <ArrowRight className="size-4" /></a>
        </div>

        <div className="mt-7 border-t border-white/10 pt-6">
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-white"><Crown className="size-5 text-[#f2c94c]" /> Exclusivo do Customer</h3>
          <p className="mt-1 text-sm text-[#a9b8d1]">Um atendimento feito para a sua empresa. Só existe neste plano.</p>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {exclusivos.map((e) => (
              <li key={e.codigo} className="flex gap-3">
                <Check className="mt-0.5 size-5 flex-none text-[#f2c94c]" strokeWidth={3} />
                <span><b className="block text-[15px] leading-snug text-white">{e.nome}</b><span className="mt-0.5 block text-sm leading-snug text-[#a9b8d1]">{e.texto}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative z-10 mt-6 rounded-[26px] border border-white/15 bg-[#0a2440]/90 p-6 md:p-8">
        <h3 className="text-lg font-extrabold text-white">{funcoesSistema.length} funções para você escolher</h3>
        <p className="mt-1 text-sm text-[#a9b8d1]">Leve só as que a sua empresa usa.</p>
        <div className="mt-6 gap-8 space-y-7 sm:columns-2 lg:columns-3">
          {grupos.map((g) => (
            <div key={g.titulo} className="break-inside-avoid">
              <h4 className="text-[15px] font-bold text-[#ff9b2f]">{g.titulo}</h4>
              <ul className="mt-3 space-y-2.5">
                {g.funcoes.map((f) => (
                  <li key={f.codigo} className="flex gap-2.5 text-[14.5px] leading-snug text-[#dbe4f2]"><Check className="mt-0.5 size-4 flex-none text-[#ff9b2f]" strokeWidth={3} /> {f.nome}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
