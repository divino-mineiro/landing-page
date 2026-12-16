import { CheckCircle2, ClipboardCheck } from 'lucide-react'
import { trial } from '../content'
import { Cta } from './Cta'

export function Hero() {
  return (
    <>
      <section id="topo" className="overflow-hidden bg-[linear-gradient(110deg,#da6116_0%,#e46c1a_58%,#e5701d_100%)] pt-16">
        <div className="mx-auto grid max-w-7xl items-end gap-6 px-5 sm:px-8 lg:min-h-[560px] lg:grid-cols-[1fr_1.12fr] lg:gap-10">
          <div className="relative z-10 self-center pt-12 pb-4 sm:pt-16 lg:py-20">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-950">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold">
                <ClipboardCheck className="size-3.5 text-gold-600" /> Feito dentro de um restaurante
              </span>
              <span className="text-sm"><b>30+ telas</b> numa conta só</span>
            </div>
            <h1 className="mt-6 max-w-xl text-[clamp(2.3rem,4.35vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-white">
              Sua <span className="text-ink-950">equipe na rotina</span> e seu restaurante na palma da mão
            </h1>
            <div className="mt-9 flex flex-wrap gap-x-4 gap-y-5">
              <div>
                <Cta intent="trial" variant="dark" className="!bg-ink-950 px-6 py-3.5 text-base !text-white hover:!bg-ink-800">{trial.cta}</Cta>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink-950"><CheckCircle2 className="size-4" /> Sem cartão de crédito</p>
              </div>
              <div>
                <Cta intent="demo" variant="outline" className="!border-2 !border-white px-6 py-3.5 text-base !text-ink-950">Agendar demonstração</Cta>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink-950"><CheckCircle2 className="size-4" /> Sem fidelidade</p>
              </div>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-[640px] items-end justify-center self-end lg:max-w-none">
            <img
              src="/equipe-divino.webp"
              alt="Equipe do ERP Divino"
              width="1346"
              height="1168"
              fetchPriority="high"
              className="block h-auto w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>
      {/* Espaço reservado para os novos recursos visuais. */}
      <div aria-hidden="true" className="h-20 bg-white lg:h-28" />
    </>
  )
}
