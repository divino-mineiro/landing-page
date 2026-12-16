import { Bell, Camera, CheckCircle2, ClipboardCheck, Pause, Play, ScanFace, Trophy, Truck, Wallet, Bike } from 'lucide-react'
import { useState } from 'react'
import { trial } from '../content'
import { useTicker } from '../lib/motion'
import { Cta } from './Cta'

const feats = [
  { icon: ScanFace, t: 'Ponto pelo rosto', d: 'Funcionário bate o ponto no tablet da entrada' },
  { icon: Camera, t: 'Tarefas com foto', d: 'Rotina só conclui com prova, e o gestor aprova' },
  { icon: Trophy, t: 'Ranking da equipe', d: 'Pontos por tarefa aprovada motivam a equipe' },
  { icon: Truck, t: 'Fornecedores e CMV', d: 'Foto da nota mostra quanto o preço subiu' },
  { icon: Bike, t: 'Motoboys e diaristas', d: 'Diárias, fretes e fechamento da semana' },
  { icon: Wallet, t: 'Financeiro', d: 'Boleto por foto, PIX com QR Code e DRE' },
]

const steps = ['A tarefa chega no celular', 'O funcionário tira a foto', 'O gestor aprova no painel', 'Os pontos entram no ranking']

const col = [
  { n: 'Pendente', c: 'bg-[#ffe0d7] border-[#f3a68f]', items: ['Limpar coifa', 'Validade câmara'] },
  { n: 'Em andamento', c: 'bg-[#ffe9ad] border-[#ecc458]', items: ['Higienizar bancadas'] },
  { n: 'Concluído', c: 'bg-[#d4efdc] border-[#85c99a]', items: ['Fechar caixa', 'Lixo reciclável'] },
]

function Visual() {
  const [paused, setPaused] = useState(false)
  const s = useTicker(4, 2600, !paused)
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[560px]">
      {/* indicador de passo */}
      <div className="absolute top-0 left-0 z-20 flex items-center gap-2 rounded-full border border-[#ded3c8] bg-white px-3 py-1.5 shadow-card">
        <span className="grid size-5 place-items-center rounded-full bg-gold-500 text-[11px] font-bold text-white">{s + 1}</span>
        <div>
          <p className="text-xs font-medium text-ink-900">{steps[s]}</p>
          <div className="mt-1 flex gap-1">
            {steps.map((_, i) => (
              <span key={i} className={`h-0.5 w-6 rounded-full ${i <= s ? 'bg-gold-500' : 'bg-paper-2'}`} />
            ))}
          </div>
        </div>
      </div>
      <button
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Continuar animação' : 'Pausar animação'}
        className="absolute top-0 right-0 z-20 grid size-10 place-items-center rounded-full border border-[#ded3c8] bg-white text-ink-900 shadow-card"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>

      {/* painel do gestor */}
      <div className="absolute top-24 right-0 w-[78%] overflow-hidden rounded-xl border border-[#ded3c8] bg-white shadow-[0_25px_50px_-20px_rgba(60,25,5,.35)]">
        <div className="flex items-center gap-1.5 border-b border-[#ded3c8] bg-paper px-3 py-2">
          <span className="size-2 rounded-full bg-red-300" />
          <span className="size-2 rounded-full bg-amber-300" />
          <span className="size-2 rounded-full bg-emerald-300" />
          <span className="ml-2 text-[10px] text-ink-500">Tarefas · Quadro da equipe</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 p-2 pl-[30%]">
          {col.map((c, ci) => (
            <div key={c.n}>
              <p className="mb-1 text-[9px] font-bold uppercase text-ink-500">{c.n}</p>
              <div className="space-y-1.5">
                {c.items.map((it, ii) => {
                  const active = (s === 2 && ci === 1) || (s === 3 && ci === 2 && ii === 0)
                  return (
                    <div key={it} className={`rounded-md border p-1.5 text-[9px] transition ${c.c} ${active ? 'scale-105 shadow-card ring-2 ring-gold-500' : ''}`}>
                      <p className="font-semibold text-ink-900">{ci === 1 && s >= 2 ? 'Fechar caixa' : it}</p>
                      <p className="mt-1 flex items-center gap-1 text-ink-700">
                        <Camera className="size-2.5" /> {ci === 2 ? '2/2' : ci === 1 ? '1/2' : '0/2'}
                      </p>
                      {ci === 1 && s === 2 && <p className="mt-1 rounded bg-gold-500 px-1 py-0.5 text-center font-bold text-white">Aprovar</p>}
                      {ci === 2 && ii === 0 && <p className="mt-0.5 font-bold text-leaf-500">+10 pts</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* celular do funcionário */}
      <div className="absolute top-14 left-4 z-10 w-[190px] rounded-[2rem] border-[6px] border-ink-950 bg-white shadow-[0_30px_50px_-15px_rgba(0,0,0,.45)]">
        <div className="mx-auto mt-1.5 h-4 w-16 rounded-full bg-ink-950" />
        <div className="h-[370px] overflow-hidden px-3 pt-3">
          <div className="brand-gradient -mx-3 -mt-3 px-3 pt-4 pb-3 text-white">
            <p className="text-[9px] text-white/70">Portal do colaborador</p>
            <p className="text-sm font-bold">Olá, João 👋</p>
            <p className="mt-1 text-[9px] text-white/80">3 tarefas hoje · 180 pts</p>
          </div>
          <div className={`mt-3 rounded-xl border p-2.5 transition ${s === 0 ? 'border-gold-500 ring-2 ring-gold-500/30' : 'border-[#ded3c8]'}`}>
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-ink-900">Fechar caixa</p>
              {s === 0 && <Bell className="size-3 text-gold-500" />}
            </div>
            <p className="text-[9px] text-ink-500">Hoje · 22:00 · 2 fotos</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[0, 1].map((i) => (
                <div key={i} className={`grid h-12 place-items-center rounded-lg text-[9px] transition ${s >= 1 && (i === 0 || s >= 2) ? 'bg-[linear-gradient(135deg,#c9b39b,#8a6a50)] text-white' : 'border border-dashed border-[#ded3c8] text-ink-300'}`}>
                  {s >= 1 && (i === 0 || s >= 2) ? <CheckCircle2 className="size-4" /> : <Camera className="size-4" />}
                </div>
              ))}
            </div>
            <p className={`mt-2 rounded-lg py-1.5 text-center text-[10px] font-bold ${s >= 3 ? 'bg-leaf-500 text-white' : 'bg-gold-500 text-white'}`}>
              {s >= 3 ? 'Aprovada · +10 pts' : s >= 1 ? 'Enviar para aprovação' : 'Tirar foto'}
            </p>
          </div>
          <div className="mt-2 rounded-xl border border-[#ded3c8] p-2.5">
            <p className="text-[11px] font-bold text-ink-900">Limpar coifa</p>
            <p className="text-[9px] text-ink-500">Amanhã · 08:00</p>
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-paper p-2">
            <Trophy className="size-4 text-gold-400" />
            <p className="text-[10px] text-ink-700">Você está em <b>4º</b> no ranking</p>
          </div>
        </div>
      </div>
      <p className="absolute right-0 bottom-0 text-[10px] text-ink-300">telas ilustrativas · dados de exemplo</p>
    </div>
  )
}

export function Hero() {
  return (
    <section id="topo" className="border-b border-[#ded3c8] bg-[#fbf6f1] pt-28 pb-16 md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ded3c8] bg-white px-3 py-1 text-xs font-semibold text-ink-700">
              <ClipboardCheck className="size-3.5 text-gold-500" /> Feito dentro de um restaurante
            </span>
            <span className="text-sm text-ink-700"><b className="text-ink-900">30+ telas</b> numa conta só</span>
          </div>
          <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-ink-950 sm:text-5xl">
            Sua <span className="text-gold-500">equipe na rotina</span> e seu restaurante na palma da mão
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-700">
            O ponto é batido pelo rosto, a tarefa só termina com foto e o fornecedor não aumenta preço escondido. Você só cuida da comida.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2">
            <div>
              <Cta intent="trial" className="px-7 py-3.5 text-base">{trial.cta}</Cta>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-700"><CheckCircle2 className="size-4 text-leaf-500" /> Sem cartão de crédito</p>
            </div>
            <div>
              <Cta intent="demo" variant="outline" className="!border-2 !border-gold-500 px-7 py-3.5 text-base !text-gold-500">Agendar demonstração</Cta>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-700"><CheckCircle2 className="size-4 text-leaf-500" /> Sem fidelidade</p>
            </div>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {feats.map((f) => (
              <div key={f.t} className="flex gap-3">
                <f.icon className="mt-0.5 size-5 shrink-0 text-ink-900" />
                <div>
                  <p className="font-semibold text-ink-900">{f.t}</p>
                  <p className="text-sm text-ink-500">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Visual />
      </div>
    </section>
  )
}
