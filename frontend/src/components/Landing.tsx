// Landing 2.1 — "Um dia com o gerente".
// A página acompanha o dia do gerente digital; cada horário mostra uma tela real do sistema.
import { Camera, Check, Mail, MessageCircle, Plus, ScanFace, TrendingUp, Wallet, X, type LucideIcon } from 'lucide-react'
import { brand, faq } from '../content'
import { DashboardScreen, screens } from './screens'

const mail = (subject = 'Quero conhecer o ERP Divino') =>
  `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)}`

const btn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400'

/* ---------------- Abertura ---------------- */
const feed: { icon: LucideIcon; tone: string; h: string; t: string; d: string }[] = [
  { icon: ScanFace, tone: 'bg-emerald-400/15 text-emerald-300', h: '07:02', t: 'Equipe completa', d: '12 de 12 bateram o ponto · 1 atraso de 8 min' },
  { icon: Camera, tone: 'bg-gold-400/15 text-gold-400', h: '09:40', t: 'Coifa limpa, com 2 fotos', d: 'Esperando a sua aprovação' },
  { icon: TrendingUp, tone: 'bg-red-400/15 text-red-300', h: '11:15', t: 'Muçarela subiu 10,6%', d: 'Na nota do Atacadista, comparado à última compra' },
  { icon: Wallet, tone: 'bg-sky-400/15 text-sky-300', h: '14:30', t: 'Boleto vence amanhã', d: 'Hortifruti Central · R$ 1.248,90' },
]

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-[#0E1F3A] pt-28 pb-20 text-white sm:pt-36 sm:pb-28">
      <div aria-hidden className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(70%_60%_at_80%_20%,rgba(218,97,22,.35),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
        <div>
          <h1 className="lp-h text-[clamp(2.75rem,7.2vw,5.6rem)] leading-[0.95] text-balance">
            O gerente que nunca tira folga.
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/75 sm:text-xl">
            O {brand.name} passa o serviço para a equipe, confere com foto, controla o ponto, vigia os preços e te avisa quando algo sai do trilho. Sua empresa funciona mesmo quando você não está lá.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={mail()} className={`${btn} bg-gold-500 text-white hover:bg-[#c55713]`}>Falar com a equipe</a>
            <a href="#dia" className={`${btn} bg-white/10 text-white hover:bg-white/15`}>Ver um dia com ele</a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[1.75rem] bg-white/[0.06] p-2 ring-1 ring-white/10 backdrop-blur">
            <div className="flex items-center gap-3 px-4 pt-3 pb-2">
              <img src="/divino-assistente-azul.png" alt="" width="36" height="36" className="size-9 rounded-xl bg-white object-contain p-0.5" />
              <div className="text-sm">
                <p className="font-semibold">Hoje, na sua empresa</p>
                <p className="text-white/55">O que o gerente já resolveu</p>
              </div>
            </div>
            <ol className="space-y-1.5 p-2">
              {feed.map((f, i) => (
                <li key={f.h} className="feed-in flex items-start gap-3 rounded-2xl bg-white/[0.06] p-3.5" style={{ animationDelay: `${0.35 + i * 0.35}s` }}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${f.tone}`}><f.icon className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline justify-between gap-3 font-semibold">
                      <span className="truncate">{f.t}</span>
                      <span className="shrink-0 text-xs font-medium tabular-nums text-white/45">{f.h}</span>
                    </p>
                    <p className="mt-0.5 text-sm text-white/60">{f.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-3 text-right text-xs text-white/35">Exemplo com dados fictícios</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Um dia com o gerente ---------------- */
type Stop = { time: string; screen: keyof typeof screens; title: string; text: string; points: string[] }
const day: Stop[] = [
  {
    time: '06:55', screen: 'ponto', title: 'Abre a casa e confere quem chegou',
    text: 'O tablet da entrada vira terminal de ponto. Cada pessoa olha para a câmera, vira o rosto e a batida fica registrada. Faltas e atrasos aparecem sem você perguntar.',
    points: ['Prova de vida em dois passos: foto impressa ou na tela não passa', 'Faltas, atrasos e saldo de horas, com feriados e folgas', 'Cada funcionário vê a própria apuração'],
  },
  {
    time: '08:00', screen: 'tarefas', title: 'Passa o serviço e cobra a execução',
    text: 'As tarefas recorrentes aparecem sozinhas no celular de cada pessoa. Para concluir, ela manda de 1 a 3 fotos, e você aprova ou devolve para refazer.',
    points: ['Quadro de tarefas por pessoa e por setor', 'Foto obrigatória para concluir, sem exceção', 'Ranking de pontos e Zona de tarefas para motivar'],
  },
  {
    time: '11:15', screen: 'cmv', title: 'Confere a nota do fornecedor',
    text: 'Chegou mercadoria? Tire foto da nota ou mande o XML. Cada item é comparado com a última compra, e o gráfico mostra quem aumentou em 1, 7 ou 30 dias.',
    points: ['Preço antes e agora, item por item', 'Ficha técnica e CMV, com exportação em Excel e PDF', 'Pedido ao fornecedor com a mensagem pronta para o WhatsApp'],
  },
  {
    time: '14:30', screen: 'financeiro', title: 'Cuida das contas a pagar',
    text: 'Aponte a câmera para o código de barras e o boleto entra com valor e vencimento. Importe o extrato do banco e concilie sem digitar nada.',
    points: ['Leitura do boleto pela câmera e QR Code de PIX', 'Extrato em OFX ou CSV, conciliação e DRE gerencial', 'Despesas fixas e uso pessoal separados do caixa'],
  },
  {
    time: '23:00', screen: 'motoboys', title: 'Fecha a semana dos motoboys e diaristas',
    text: 'Quem trabalhou, quem folgou, quanto de frete e de diária. No fim de semana, ele avisa quem ainda não foi pago.',
    points: ['Grade da semana por pessoa e por dia', 'Pagar o dia com um toque', 'Escala de diaristas por data'],
  },
]

function Dia() {
  return (
    <section id="dia" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-6xl">Um dia com o gerente.</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">
            Do ponto da manhã ao fechamento da semana. Estas são as telas reais do sistema, com dados de exemplo.
          </p>
        </div>

        <ol className="relative mt-20 space-y-24 sm:space-y-32">
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-[#E3E7ED] lg:left-[calc(30%-1px)]" />
          {day.map((s) => {
            const Screen = screens[s.screen]
            return (
              <li key={s.time} className="relative grid gap-8 pl-9 lg:grid-cols-[30%_1fr] lg:gap-0 lg:pl-0">
                <span aria-hidden className="absolute top-3 left-0 size-[15px] rounded-full border-[3px] border-white bg-gold-500 shadow-[0_0_0_1px_#DA6116] lg:left-[calc(30%-8px)]" />
                <div className="lg:sticky lg:top-28 lg:self-start lg:pr-12">
                  <p className="lp-h text-5xl leading-none tabular-nums text-gold-500 sm:text-6xl">{s.time}</p>
                  <h3 className="lp-h mt-4 text-2xl leading-tight text-ink-900 sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-700">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-[15px] text-ink-800">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-gold-500" strokeWidth={3} />{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0 lg:pl-12">
                  <div className="rounded-[1.75rem] bg-[#F3F5F8] p-3 sm:p-5">
                    <Screen />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Visão geral ---------------- */
function VisaoGeral() {
  return (
    <section id="visao-geral" className="bg-[#F3F5F8] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-6xl">E você acompanha tudo de onde estiver.</h2>
          <p className="text-lg leading-relaxed text-ink-700 lg:pb-2">
            A Visão geral junta pagamentos, boletos, PIX, tarefas e agendas numa tela só, no celular ou no computador. Cada pessoa vê só o que tem permissão para ver.
          </p>
        </div>
        <div className="mt-14"><DashboardScreen /></div>
      </div>
    </section>
  )
}

/* ---------------- Assistente ---------------- */
function Assistente() {
  const chat = [
    { me: true, t: 'Ranking' },
    { me: false, t: 'O ranking conta só tarefas aprovadas. Neste mês, a Juliana lidera com 2.215 pontos.' },
    { me: true, t: 'Boletos' },
    { me: false, t: 'Há 3 boletos a vencer nesta semana, somando R$ 4.380,00. Quer abrir a página de Boletos?' },
  ]
  return (
    <section id="assistente" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1fr_1fr]">
        <div className="order-2 lg:order-1">
          <div className="mx-auto max-w-md rounded-[1.75rem] bg-[#0E1F3A] p-2 shadow-[0_40px_80px_-40px_rgba(14,31,58,.7)]">
            <div className="flex items-center gap-3 px-4 py-3 text-white">
              <img src="/divino-assistente-azul.png" alt="" width="36" height="36" className="size-9 rounded-xl bg-white object-contain p-0.5" />
              <p className="text-sm font-semibold">Assistente Divino</p>
            </div>
            <div className="space-y-2.5 rounded-[1.4rem] bg-white p-4">
              {chat.map((m, i) => (
                <div key={i} className={m.me ? 'flex justify-end' : 'flex'}>
                  <p className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${m.me ? 'rounded-br-md bg-gold-500 font-semibold text-white' : 'rounded-bl-md bg-[#F3F5F8] text-ink-900'}`}>{m.t}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Ponto', 'Tarefas', 'DRE e extratos', 'Motoboys'].map((t) => (
                  <span key={t} className="rounded-lg border border-[#E3E7ED] px-2.5 py-1 text-xs font-medium text-ink-700">{t}</span>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-ink-500">Exemplo com dados fictícios</p>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-5xl">Ele também responde a equipe.</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">
            Toque no chef no canto da tela e escolha o assunto. O assistente explica, mostra os números do momento e leva direto para a página certa, para você e para cada funcionário.
          </p>
          <p className="mt-4 text-ink-500">Ele funciona por assuntos prontos. Não é uma inteligência artificial e não inventa respostas.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Para quem ---------------- */
const segmentos = ['Restaurantes e bares', 'Lanchonetes e padarias', 'Delivery', 'Comércio e varejo', 'Mercados e atacados', 'Clínicas e salões', 'Oficinas', 'Academias', 'Serviços e escritórios']

function ParaQuem() {
  return (
    <section id="para-quem" className="bg-[#0E1F3A] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <p className="max-w-xl text-lg leading-relaxed text-white/70">
          Ele nasceu dentro de um restaurante em operação. Hoje serve para qualquer empresa que tem equipe e precisa de alguém de olho na rotina:
        </p>
        <ul className="lp-h mt-10 flex flex-wrap gap-x-5 gap-y-2 text-3xl leading-tight sm:text-5xl">
          {segmentos.map((s, i) => (
            <li key={s} className={i % 3 === 1 ? 'text-gold-400' : 'text-white'}>
              {s}{i < segmentos.length - 1 && <span className="text-white/25">,</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Comparativo ---------------- */
const compara = [
  'Está de olho todos os dias, inclusive fim de semana e feriado',
  'Confere cada tarefa com foto antes de dar como feita',
  'Sabe na hora quem faltou ou atrasou',
  'Percebe quando o fornecedor aumenta o preço',
  'Lembra do boleto e do pagamento de motoboys e diaristas',
  'Registra quem fez o quê, e quando',
]

function Comparativo() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr]">
        <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-5xl">Sem ele, tudo isso depende de você lembrar.</h2>
        <div>
          <div className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-x-2 border-b border-[#E3E7ED] pb-3 text-sm font-semibold sm:grid-cols-[1fr_7rem_7rem]">
            <span />
            <span className="text-center text-ink-500">Sem sistema</span>
            <span className="text-center text-gold-600">{brand.name}</span>
          </div>
          {compara.map((r) => (
            <div key={r} className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-x-2 border-b border-[#E3E7ED] py-4 sm:grid-cols-[1fr_7rem_7rem]">
              <span className="text-[15px] text-ink-900 sm:text-base">{r}</span>
              <span className="flex justify-center"><X className="size-5 text-ink-300" /></span>
              <span className="flex justify-center"><Check className="size-5 text-gold-500" strokeWidth={3} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Planos + como começar ---------------- */
function Planos() {
  const planos = [
    { n: 'Básico', d: 'Para organizar a rotina e o ponto da equipe.' },
    { n: 'Profissional', d: 'O gerente digital completo: ponto, tarefas, fornecedores, contas e motoboys.', destaque: true },
    { n: 'Max', d: 'Para empresas maiores ou com mais de uma unidade.' },
  ]
  const passos = [
    { t: 'Fale com a gente', d: `Mande um e-mail para ${brand.email} contando como é a sua empresa.` },
    { t: 'Configuramos com você', d: 'Equipe, grupos de acesso, fornecedores e a rotina de tarefas.' },
    { t: 'O gerente começa a trabalhar', d: 'Ponto, tarefas, notas e contas rodando com a sua equipe.' },
  ]
  return (
    <section id="planos" className="bg-[#F3F5F8] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-6xl">Planos</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">O valor depende do tamanho da equipe. Conte como é a sua empresa e mandamos uma proposta.</p>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.25fr_1fr]">
          {planos.map((p) => (
            <article key={p.n} className={`flex flex-col rounded-[1.5rem] p-8 ${p.destaque ? 'bg-[#0E1F3A] text-white lg:py-11' : 'bg-white text-ink-900'}`}>
              <h3 className="lp-h text-3xl">{p.n}</h3>
              <p className={`mt-3 flex-1 leading-relaxed ${p.destaque ? 'text-white/75' : 'text-ink-700'}`}>{p.d}</p>
              <a href={mail(`Proposta do plano ${p.n}`)} className={`${btn} mt-8 ${p.destaque ? 'bg-gold-500 text-white hover:bg-[#c55713]' : 'bg-[#F3F5F8] text-ink-900 hover:bg-[#E3E7ED]'}`}>Pedir proposta</a>
            </article>
          ))}
        </div>

        <h3 className="lp-h mt-24 text-3xl text-ink-900 sm:text-4xl">Como começar</h3>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {passos.map((p, i) => (
            <li key={p.t} className="border-t-2 border-ink-900 pt-5">
              <p className="lp-h text-xl text-gold-500">{i + 1}.</p>
              <p className="mt-2 text-lg font-semibold text-ink-900">{p.t}</p>
              <p className="mt-1.5 leading-relaxed text-ink-700">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Dúvidas ---------------- */
const extraFaq = [
  { q: 'O ERP Divino substitui um gerente?', a: 'Ele assume a parte repetitiva da gerência: distribuir tarefas, cobrar e conferir com foto, controlar o ponto, lembrar de pagamentos e avisar quando algo sai do trilho. As decisões continuam com você e com quem você escolher.' },
  { q: 'O assistente é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você tem permissão para ver e leva até a página certa.' },
]

function Duvidas() {
  return (
    <section id="duvidas" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr]">
        <h2 className="lp-h text-4xl leading-[1.02] text-ink-900 sm:text-5xl">Perguntas frequentes</h2>
        <div className="border-t border-[#E3E7ED]">
          {[...extraFaq, ...faq].map((f) => (
            <details key={f.q} className="group border-b border-[#E3E7ED] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-gold-500 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-ink-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Contato ---------------- */
function Contato() {
  const msg = encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)
  return (
    <section id="contato" className="relative overflow-hidden bg-gold-500 py-24 text-white sm:py-32">
      <div className="relative mx-auto max-w-6xl px-5">
        <h2 className="lp-h max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98]">Coloque o gerente para trabalhar na sua empresa.</h2>
        <p className="mt-6 max-w-xl text-lg text-white/85">Conte como é a sua empresa. A gente responde e mostra o {brand.name} funcionando com a sua rotina.</p>
        <a href={mail()} className="lp-h mt-10 inline-block break-all text-3xl underline decoration-white/40 decoration-2 underline-offset-8 hover:decoration-white sm:text-5xl">
          {brand.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={mail()} className={`${btn} bg-[#0E1F3A] text-white hover:bg-[#1b3050]`}><Mail className="size-5" /> Enviar e-mail</a>
          {brand.whatsapp && (
            <a href={`https://wa.me/${brand.whatsapp}?text=${msg}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-white text-ink-900 hover:bg-white/90`}><MessageCircle className="size-5" /> WhatsApp</a>
          )}
        </div>
      </div>
    </section>
  )
}

export function Landing() {
  return (
    <div className="lp">
      <Hero />
      <Dia />
      <VisaoGeral />
      <Assistente />
      <ParaQuem />
      <Comparativo />
      <Planos />
      <Duvidas />
      <Contato />
    </div>
  )
}
