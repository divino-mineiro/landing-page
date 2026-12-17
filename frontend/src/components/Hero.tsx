import { CheckCircle2, ClipboardCheck, Sparkles } from 'lucide-react'
import { trial } from '../content'
import { Cta } from './Cta'

export function Hero() {
  return (
    <>
      <section id="topo" className="overflow-hidden bg-[linear-gradient(110deg,#da6116_0%,#e46c1a_58%,#e5701d_100%)] pt-16">
        <div className="mx-auto grid max-w-6xl items-end gap-4 px-5 md:grid-cols-[1.15fr_1fr] md:gap-6 lg:min-h-[560px] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="relative z-10 min-w-0 self-start pt-8 pb-1 sm:pt-10 md:pb-8 lg:pt-8 lg:pb-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-950">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 py-1 pr-3 pl-1 text-xs font-semibold shadow-sm backdrop-blur">
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-gold-600"><Sparkles className="size-3" /> Novo</span>
                <ClipboardCheck className="size-3.5 text-gold-600" /> Seu gerente digital
              </span>
              <span className="text-sm"><b>30+ telas</b> numa conta só</span>
            </div>
            <h1 className="mt-4 max-w-xl text-[clamp(1.75rem,3.4vw,2.625rem)] text-balance leading-[1.08] font-bold tracking-tight text-white">
              O <span className="text-ink-950">gerente</span> que sua empresa precisava. E que <span className="text-ink-950">nunca tira folga</span>.
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Distribui as tarefas, confere com foto, controla o ponto, vigia os gastos e te avisa quando algo sai do trilho.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-3 gap-y-3">
              <div>
                <Cta intent="trial" variant="dark" className="!bg-ink-950 min-h-14 whitespace-nowrap px-5 py-3.5 text-[15px] sm:px-6 sm:text-base !text-white hover:!bg-ink-800">{trial.cta}</Cta>
              </div>
              <div>
                <Cta intent="demo" variant="outline" className="!border-2 !border-white min-h-14 whitespace-nowrap px-5 py-3.5 text-[15px] sm:px-6 sm:text-base !text-ink-950">Agendar demonstração</Cta>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink-950"><CheckCircle2 className="size-4" /> Sem fidelidade</p>
              </div>
            </div>
            <img
              src="/dispositivos-divino.webp"
              alt="ERP Divino no tablet, notebook e celular"
              width="1671"
              height="941"
              className="mt-5 block h-auto w-full max-w-[400px] object-contain lg:mt-4 lg:max-w-[440px]"
            />
          </div>
          <div className="relative mx-auto flex w-full max-w-[340px] min-w-0 items-end justify-center self-end sm:max-w-[420px] md:max-w-none">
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
    </>
  )
}

