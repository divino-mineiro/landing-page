import { CheckCircle2, ClipboardCheck, Receipt, ScanFace, Sparkles } from 'lucide-react'
import { trial } from '../content'
import { Cta } from './Cta'
import { DeviceShowcase } from './DeviceShowcase'

export function Hero() {
  return (
    <>
      <section id="topo" className="overflow-hidden bg-[linear-gradient(110deg,#da6116_0%,#e46c1a_58%,#e5701d_100%)] pt-16">
        <div className="mx-auto grid max-w-6xl items-end gap-4 px-5 md:grid-cols-[1.15fr_1fr] md:gap-6 lg:min-h-[560px] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="relative z-10 min-w-0 self-start pt-8 pb-1 sm:pt-10 md:pb-8 lg:pt-8 lg:pb-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-950">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 py-1 pr-3 pl-1 text-xs font-semibold shadow-sm backdrop-blur">
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-gold-600"><Sparkles className="size-3" /> Novo</span>
                <ClipboardCheck className="size-3.5 text-gold-600" /> Feito dentro de um restaurante
              </span>
              <span className="text-sm"><b>30+ telas</b> numa conta só</span>
            </div>
            <h1 className="mt-4 max-w-xl text-[clamp(1.75rem,3.4vw,2.625rem)] text-balance leading-[1.08] font-bold tracking-tight text-white">
              Sua <span className="text-ink-950">equipe na rotina</span> e seu restaurante na palma da mão
            </h1>
            <div className="mt-5 flex flex-wrap gap-x-3 gap-y-3">
              <div>
                <Cta intent="trial" variant="dark" className="!bg-ink-950 min-h-14 whitespace-nowrap px-5 py-3.5 text-[15px] sm:px-6 sm:text-base !text-white hover:!bg-ink-800">{trial.cta}</Cta>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink-950"><CheckCircle2 className="size-4" /> Sem cartão de crédito</p>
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
            {/* Cards de vidro flutuando em volta da foto (dados de exemplo) */}
            <FloatCard className="top-[1%] left-0 sm:top-[10%] sm:-left-2 md:max-lg:hidden lg:-left-8" icon={<ScanFace className="size-5 text-leaf-500" />} tom="bg-emerald-100" titulo="Ponto registrado" linha="Maria · 08:02" selo="Facial" />
            <FloatCard className="top-[13%] right-0 float-slow sm:top-[24%] sm:-right-2 md:max-lg:hidden lg:-right-6" icon={<Receipt className="size-5 text-gold-500" />} tom="bg-orange-100" titulo="Boleto vence hoje" linha="R$ 2.140,90" selo="Pendente" />
            <FloatCard className="bottom-[14%] left-0 hidden sm:-left-4 sm:flex lg:-left-12" icon={<ClipboardCheck className="size-5 text-leaf-500" />} tom="bg-emerald-100" titulo="Tarefa concluída" linha="Câmara fria · com foto" selo="Aprovada" atraso />
          </div>
        </div>
      </section>
      <DeviceShowcase />
    </>
  )
}

function FloatCard({ icon, tom, titulo, linha, selo, className = '', atraso = false }: { icon: React.ReactNode; tom: string; titulo: string; linha: string; selo: string; className?: string; atraso?: boolean }) {
  return (
    <div
      className={`float absolute z-10 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/85 py-2 pr-3 pl-2 shadow-[0_18px_40px_-18px_rgba(60,25,5,0.55)] backdrop-blur-md ${className}`}
      style={atraso ? { animationDelay: '-3s' } : undefined}
    >
      <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tom}`}>{icon}</span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[13px] font-bold text-ink-950">{titulo}</span>
        <span className="block text-xs text-ink-500">{linha}</span>
      </span>
      <span className="ml-1 hidden rounded-full bg-paper-2 px-2 py-0.5 text-[10px] font-semibold text-ink-700 sm:inline">{selo}</span>
    </div>
  )
}
