// Landing 2.2 — estilo da referência "Forcha": gradiente forte, ondas, formas redondas
// e a dupla Divino Mineiro ERP como personagens. Telas do sistema em miniatura nos cards.
import {
  Bell, ChartColumn, Check, Gift, Layers, ClipboardCheck, LayoutGrid, ShoppingCart, Users, Plus, ScanFace, TrendingUp, Wallet, X, type LucideIcon,
} from 'lucide-react'
import { Fragment, useState, type ReactNode } from 'react'
import { brand, comparaGrupos, faq, planos } from '../content'
import { ProvaSocial } from './ProvaSocial'
import { Dores, Historia } from './DoresHistoria'
import { ComoComecar } from './ComoComecar'
import { HeroCarrossel } from './HeroCarrossel'
import { ContatoForm } from './ContatoForm'
import { setIntent, type Intent } from '../lib/intent'
import { linkCheckout } from '../lib/checkout'
import { DashboardScreen, screens } from './screens'
import { AssistentePainel, BoletoModal, CmvMobile, DespesasFixas, FornecedorProdutos, MensagemMobile, PixModal, SolicitacaoMobile, SolicitacoesMobile } from './screens2'


const GRAD = 'bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_35%,#b8500f_62%,#0e1f3a_100%)]'

/** Botão em pílula. Com `intent`, leva ao formulário de contato já com o assunto marcado. */
function Pill({ href = '#contato', intent, children, variant = 'solid', className = '' }: { href?: string; intent?: Intent; children: ReactNode; variant?: 'solid' | 'white' | 'outline' | 'outlineLight'; className?: string }) {
  const v = {
    solid: 'bg-gold-500 text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713]',
    white: 'bg-white text-gold-600 shadow-[0_12px_24px_-12px_rgba(0,0,0,.4)] hover:bg-orange-50',
    outline: 'border-2 border-gold-500 text-gold-600 hover:bg-orange-50',
    outlineLight: 'border-2 border-white/80 text-white hover:bg-white/10',
  }[variant]
  return (
    <a href={href} onClick={intent ? () => setIntent(intent) : undefined} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold tracking-wide transition-[background-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${v} ${className}`}>
      {children}
    </a>
  )
}

function Heading({ over, title, text, center = true, light = false }: { over?: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl px-5 text-center' : 'max-w-xl'}>
      {over && <p className={`text-sm font-bold ${light ? 'text-orange-200' : 'text-gold-500'}`}>{over}</p>}
      <h2 className={`lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] ${light ? 'text-white' : 'grad-text'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/85' : 'text-ink-700'}`}>{text}</p>}
    </div>
  )
}

function Wave({ fill = '#fff', className = '' }: { fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className={`block h-20 w-full sm:h-32 ${className}`} aria-hidden>
      <path d="M0 140V70C240 10 480 0 720 40s480 90 720 20v80Z" fill={fill} />
    </svg>
  )
}

/** Forma orgânica em gradiente (decoração). */
function Blob({ className = '', d = 0 }: { className?: string; d?: 0 | 1 }) {
  const path = [
    'M421 63c62 52 92 151 66 238s-109 162-205 175S82 437 37 352-3 152 64 84 359 11 421 63Z',
    'M439 96c48 78 54 186-4 262s-180 120-271 92S2 342 4 246 64 70 158 28s233-10 281 68Z',
  ][d]
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden>
      <defs>
        <linearGradient id={`b${d}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7a531" />
          <stop offset=".6" stopColor="#da6116" />
          <stop offset="1" stopColor="#0e1f3a" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#b${d})`} />
    </svg>
  )
}

/* ---------------- 2. Faça mais ---------------- */
function FacaMais() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="relative mx-auto grid aspect-square w-full max-w-[480px] place-items-center">
          <Blob className="absolute inset-[6%] size-[88%]" />
          <img src="/dispositivos-divino.webp" alt="ERP Divino no tablet, no notebook e no celular" width="1671" height="941" className="relative block h-auto w-[112%] max-w-none drop-shadow-[0_30px_40px_rgba(14,31,58,.35)]" loading="lazy" />
        </div>
        <div>
          <Heading center={false} title="Faça mais com a sua equipe, com menos correria" text={`O ${brand.name} nasceu dentro de um restaurante em operação. Ele assume a parte repetitiva da gerência para você cuidar do que importa: o cliente, o produto e o crescimento.`} />
          <ul className="mt-6 space-y-3">
            {['A rotina acontece mesmo quando você não está lá', 'Nada fica no "eu fiz": tudo tem foto e registro', 'Você fica sabendo dos problemas antes que cresçam'].map((t) => (
              <li key={t} className="flex gap-3 text-ink-800"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-white"><Check className="size-3" strokeWidth={3} /></span>{t}</li>
            ))}
          </ul>
          <Pill intent="demo" variant="outline" className="mt-8">Quero conhecer</Pill>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 4. O que ele faz (cards com miniatura da tela) ---------------- */
type Card = { screen: keyof typeof screens; icon: LucideIcon; t: string; d: string }
const cards: Card[] = [
  { screen: 'ponto', icon: ScanFace, t: 'Controla o ponto', d: 'Ponto pelo rosto no tablet da entrada. Faltas, atrasos e saldo calculados sozinhos.' },
  { screen: 'tarefas', icon: ClipboardCheck, t: 'Cobra a rotina', d: 'Tarefas com foto obrigatória, aprovação do gestor e ranking de pontos da equipe.' },
  { screen: 'cmv', icon: TrendingUp, t: 'Vigia os preços', d: 'Foto da nota fiscal mostra na hora o que o fornecedor aumentou.' },
  { screen: 'financeiro', icon: Wallet, t: 'Cuida das contas', d: 'Boleto lido pela câmera, QR Code de PIX, extrato conciliado e DRE do mês.' },
  { screen: 'motoboys', icon: Bell, t: 'Fecha a semana', d: 'Diárias, fretes e pagamentos de motoboys e diaristas, com aviso de pendência.' },
]

function Mini({ screen }: { screen: keyof typeof screens }) {
  const S = screens[screen]
  return (
    <div className="relative h-60 overflow-hidden bg-[linear-gradient(160deg,#fff3e8,#ffe2c9)]">
      <div className="pointer-events-none absolute top-4 left-4 w-[170%] origin-top-left scale-[0.58] select-none" aria-hidden>
        <S />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
    </div>
  )
}

function OQueFaz() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Heading over="O que ele faz" title="Cada tarefa de um bom gerente, todos os dias" text="Estas são telas do próprio sistema, com dados de exemplo." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <article key={c.t} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]">
            <Mini screen={c.screen} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="lp-h flex items-center gap-2 text-lg text-ink-900"><c.icon className="size-5 text-gold-500" />{c.t}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-700">{c.d}</p>
            </div>
          </article>
        ))}
        <article className={`flex flex-col justify-center rounded-3xl ${GRAD} p-8 text-white`}>
          <h3 className="lp-h text-2xl">E mais de 30 telas</h3>
          <p className="mt-3 leading-relaxed text-white/90">Estoque e inventário, solicitações de compra, agenda, mural de avisos, calendário de escala, relatórios, permissões e auditoria.</p>
          <Pill href="/demonstracao" variant="white" className="mt-6 self-start">Ver todas as telas</Pill>
        </article>
      </div>
    </section>
  )
}

/* ---------------- 4b. Do pedido ao pagamento ---------------- */
function Compras() {
  const passos = [
    { t: 'Crie a solicitação', d: 'Escolha o fornecedor, marque os produtos e a quantidade.', el: <SolicitacaoMobile /> },
    { t: 'Ela fica pronta na lista', d: 'Cada solicitação com o fornecedor, a data e o número.', el: <SolicitacoesMobile /> },
    { t: 'Envie pelo WhatsApp', d: 'No botão do WhatsApp, a mensagem já sai escrita para o fornecedor.', el: <MensagemMobile /> },
  ]
  return (
    <section className="overflow-hidden bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Compras" title="Do pedido ao fornecedor em três toques" text="Crie a solicitação, veja ela pronta e clique no WhatsApp: a mensagem personalizada para o seu fornecedor já vai escrita." />
      <ol data-arrastar className="mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-6 lg:justify-center">
        {passos.map((p, i) => (
          <li key={p.t} className="flex w-[270px] shrink-0 snap-center flex-col items-center text-center">
            {p.el}
            <span className="mt-6 grid size-9 place-items-center rounded-full bg-gold-500 font-bold text-white">{i + 1}</span>
            <p className="lp-h mt-3 text-lg text-ink-900">{p.t}</p>
            <p className="mt-1 text-ink-700">{p.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------------- 4c. Fornecedores e pagamentos ---------------- */
function Pagamentos() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <Heading over="Fornecedores e pagamentos" title="Fornecedores, PIX e boletos sem perder nada" text="Produtos e preços de cada fornecedor, PIX com QR Code pronto para pagar, boletos com código de barras e as despesas fixas do mês." />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-5 lg:grid-cols-2">
        <div className="space-y-6"><FornecedorProdutos /><DespesasFixas /></div>
        <div className="relative space-y-6 lg:pt-10">
          <div aria-hidden className="absolute -top-6 -right-10 size-72 rounded-full bg-orange-100" />
          <div className="relative flex justify-center"><PixModal /></div>
          <div className="relative flex justify-center"><BoletoModal /></div>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-ink-500">Telas do sistema com dados fictícios</p>
    </section>
  )
}

/* ---------------- 5. Visão geral ---------------- */
function VisaoGeral() {
  return (
    <section className={`relative overflow-hidden ${GRAD} text-white`}>
      <Wave fill="#fff" className="rotate-180" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Heading center={false} light over="Visão geral" title="Você acompanha tudo de onde estiver" text="Pagamentos, boletos, PIX, tarefas e agendas numa tela só, no celular ou no computador. Cada pessoa vê só o que pode ver." />
          <Pill intent="demo" variant="white" className="mt-8">Agendar demonstração</Pill>
        </div>
        <div className="relative pb-0 lg:pb-10">
          <div className="relative h-[300px] overflow-hidden rounded-3xl bg-white/10 p-4 ring-1 ring-white/20 sm:h-[380px]">
            <div className="pointer-events-none w-[200%] origin-top-left scale-50 select-none sm:w-[160%] sm:scale-[0.62]" aria-hidden><DashboardScreen /></div>
          </div>
          <div className="absolute -bottom-6 -left-10 hidden origin-bottom-left scale-[0.72] lg:block"><CmvMobile /></div>
        </div>
      </div>
      <Wave fill="#fff" />
    </section>
  )
}

/* ---------------- 6. Assistente ---------------- */
function Assistente() {
  return (
    <section id="assistente" className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <Heading center={false} over="Assistente" title="Ele também tira as dúvidas da equipe" text="Toque no chef no canto da tela e escolha o assunto. Ele resume os números do momento, atualiza os dados e te leva direto para a página certa. Não é inteligência artificial: funciona por assuntos prontos." />
        <div className="relative mx-auto flex w-full max-w-[420px] justify-center">
          <Blob d={1} className="absolute -inset-8 size-[calc(100%+4rem)] opacity-90" />
          <div className="relative py-6"><AssistentePainel /></div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 7. Para quem + comparativo ---------------- */
const segmentos = ['Restaurantes e bares', 'Lanchonetes e padarias', 'Delivery', 'Comércio e varejo', 'Mercados e atacados', 'Clínicas e salões', 'Oficinas', 'Academias', 'Serviços e escritórios']
const compara = [
  'Está de olho todos os dias, inclusive fim de semana e feriado',
  'Confere cada tarefa com foto antes de dar como feita',
  'Sabe na hora quem faltou ou atrasou',
  'Percebe quando o fornecedor aumenta o preço',
  'Lembra do boleto e do pagamento de motoboys e diaristas',
]

function ParaQuem() {
  return (
    <section id="para-quem" className="bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Para quem é" title="Para qualquer empresa com equipe" />
      <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 px-5">
        {segmentos.map((s) => (
          <li key={s} className="rounded-full bg-white px-5 py-2.5 font-semibold text-ink-800 shadow-[0_10px_25px_-15px_rgba(184,80,15,.6)]">{s}</li>
        ))}
      </ul>
      <div className="mx-auto mt-16 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_25px_55px_-25px_rgba(14,31,58,.35)]">
          <div className="grid grid-cols-[1fr_5rem_5rem] text-xs font-bold sm:grid-cols-[1fr_8rem_8rem] sm:text-sm">
            <span className="p-4" />
            <span className="p-4 text-center text-ink-500">Sem sistema</span>
            <span className="bg-gold-500 p-4 text-center text-white">{brand.name}</span>
          </div>
          {compara.map((r) => (
            <div key={r} className="grid grid-cols-[1fr_5rem_5rem] items-center border-t border-[#f1e6db] sm:grid-cols-[1fr_8rem_8rem]">
              <span className="p-4 text-[15px] text-ink-900">{r}</span>
              <span className="flex justify-center"><X className="size-5 text-ink-300" /></span>
              <span className="flex h-full items-center justify-center bg-orange-50"><Check className="size-5 text-gold-500" strokeWidth={3} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 8. Planos ---------------- */
function Valor({ v, destaque }: { v: boolean | string; destaque?: boolean }) {
  if (v === true) return <Check className={`mx-auto size-5 ${destaque ? 'text-gold-600' : 'text-gold-500'}`} strokeWidth={3} aria-label="Incluso" />
  if (v === false) return <span className="text-ink-300" aria-label="Não incluso">—</span>
  return <span className="text-[13px] font-semibold text-ink-800">{v}</span>
}

/** Celular: em vez da tabela larga, escolhe um plano e vê a lista de recursos com ✓ / —. */
function CompararCelular() {
  const [k, setK] = useState(1)
  return (
    <div className="mt-6 md:hidden">
      <div className="grid grid-cols-4 gap-1 rounded-2xl bg-[#fff1e6] p-1" role="tablist" aria-label="Escolha o plano">
        {planos.map((p, i) => (
          <button key={p.id} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)}
            className={`rounded-xl px-1 py-2.5 text-[13px] font-bold ${i === k ? 'bg-gold-500 text-white shadow' : 'text-ink-800'}`}>
            {p.nome === 'Profissional' ? 'Pro' : p.nome}
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm font-bold text-ink-900">
        {planos[k].nome} · {planos[k].promo
          ? <>R$ {planos[k].promo} no 1º mês <s className="font-medium text-ink-500">R$ {planos[k].preco}</s></>
          : planos[k].preco ? `R$ ${planos[k].preco}/mês` : 'Sob consulta'}
        {planos[k].id !== 'customer' && <span className="block text-xs font-bold text-gold-600">{planos[k].usuarios}</span>}
      </p>
      {planos[k].personalizado ? (
        <div className="mt-3 rounded-3xl bg-white p-6 text-center shadow-[0_25px_55px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]" role="tabpanel">
          <p className="lp-h text-lg text-ink-900">Customizado para o seu negócio</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{planos[k].personalizado}</p>
        </div>
      ) : (
      <div className="mt-3 overflow-hidden rounded-3xl bg-white shadow-[0_25px_55px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]" role="tabpanel">
        {comparaGrupos.map((g) => (
          <div key={g.titulo}>
            <p className="bg-[#fff8f2] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-ink-700">{g.titulo}</p>
            <ul>
              {g.linhas.map((linha) => (
                <li key={linha.item} className="flex items-center justify-between gap-3 border-t border-[#f1e6db] px-4 py-3">
                  <span className={`text-sm ${linha.v[k] === false ? 'text-ink-300 line-through decoration-ink-300/60' : 'text-ink-900'}`}>{linha.item}</span>
                  <span className="max-w-[45%] shrink-0 text-right"><Valor v={linha.v[k]} /></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      )}
    </div>
  )
}

function Planos() {
  return (
    <section id="planos" className="bg-white py-20 sm:py-24">
      <Heading over="Planos" title="Um plano para cada tamanho de empresa" text="Sem fidelidade e sem taxa de adesão. Comece pelo plano que cabe hoje e suba quando a equipe crescer." />
      <div className="mx-auto mt-12 grid max-w-7xl items-stretch gap-6 px-5 md:grid-cols-2 xl:grid-cols-4">
        {planos.map((p) => (
          <article key={p.id} className={`relative flex flex-col rounded-3xl p-7 ${p.destaque ? `${GRAD} text-white shadow-[0_30px_60px_-25px_rgba(184,80,15,.8)] xl:-my-3 xl:py-10` : 'bg-white shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]'}`}>
            {p.destaque && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink-900 px-4 py-1 text-xs font-bold tracking-wide text-white">Mais escolhido</span>}
            <h3 className="lp-h text-2xl">{p.nome}</h3>
            <p className={`mt-2 min-h-12 text-sm leading-relaxed ${p.destaque ? 'text-white/90' : 'text-ink-700'}`}>{p.descricao}</p>
            <div className="mt-5">
              {p.preco ? (
                <p className="flex items-end gap-1">
                  <span className="pb-1.5 text-lg font-bold">R$</span>
                  <span className="lp-h text-5xl leading-none">{p.promo ?? p.preco}</span>
                  <span className={`pb-1 text-sm ${p.destaque ? 'text-white/80' : 'text-ink-500'}`}>{p.promo ? '/1º mês' : '/mês'}</span>
                </p>
              ) : (
                <p className="lp-h text-3xl leading-[3rem]">Sob consulta</p>
              )}
              {/* Preço do 1º mês em destaque; o valor cheio fica riscado, menor, mas sempre visível. */}
              {p.promo
                ? <p className={`mt-2 h-6 text-sm ${p.destaque ? 'text-white/85' : 'text-ink-500'}`}><s className="font-semibold">R$ {p.preco}</s> · depois R$ {p.preco}/mês</p>
                : p.id === 'max'
                  ? <p className="mt-2 h-6 text-sm font-semibold text-ink-500">1ª cobrança só no 8º dia</p>
                  : <p className="mt-2 hidden h-6 xl:block" aria-hidden />}
              {/* Max: o teste grátis em destaque (cadastra o cartão e só cobra no 8º dia). */}
              {p.id === 'max' && (
                <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff7a18] to-[#ff9b2f] px-3 py-2.5 text-[15px] font-extrabold text-white shadow-[0_10px_22px_-12px_rgba(255,122,24,.9)]">
                  <Gift className="size-5" /> 7 dias grátis para testar
                </p>
              )}
            </div>
            <p className={`mt-4 text-sm font-bold ${p.destaque ? 'text-white' : 'text-ink-900'}`}>{p.usuarios}</p>
            <p className={`text-xs ${p.destaque ? 'text-white/80' : 'text-ink-500'}`}>{p.extra ?? 'Preço montado para a sua empresa'}</p>
            {/* Básico, Profissional e Max vão direto ao pagamento do Asaas; o Customer abre a página de montar o plano. */}
            {p.id === 'max'
              ? <Pill href="/max/teste" variant="solid" className="mt-6 w-full">Testar 7 dias grátis</Pill>
              : linkCheckout(p.id)
              ? <Pill href={linkCheckout(p.id)!} variant={p.destaque ? 'white' : 'solid'} className="mt-6 w-full">{p.cta}</Pill>
              : <Pill href="/montar-plano" variant={p.destaque ? 'white' : 'solid'} className="mt-6 w-full">{p.cta}</Pill>}
            <div className={`mt-7 border-t pt-6 ${p.destaque ? 'border-white/25' : 'border-[#f1e6db]'}`}>
              {p.personalizado && (
                <div className="rounded-2xl bg-orange-50 p-5 text-sm leading-relaxed text-ink-800">
                  <p className="lp-h text-base text-ink-900">Customizado para o seu negócio</p>
                  <p className="mt-2">{p.personalizado}</p>
                </div>
              )}
              {/* "Tudo do Básico/Profissional" em destaque: o plano leva o anterior inteiro e mais os itens abaixo. */}
              {p.base && (
                <p className={`mb-4 flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-[15px] font-extrabold ${p.destaque ? 'bg-white/15 text-white ring-1 ring-white/30' : 'bg-orange-50 text-ink-900 ring-1 ring-orange-200'}`}>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full ${p.destaque ? 'bg-white text-gold-600' : 'bg-gold-500 text-white'}`}><Layers className="size-4" /></span>
                  <span>{p.base.replace(/,? mais:$/, '')} <span className={p.destaque ? 'text-white/85' : 'text-gold-600'}>+ estes:</span></span>
                </p>
              )}
              <ul className="space-y-2.5">
                {p.inclui.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-snug">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${p.destaque ? 'bg-white text-gold-600' : 'bg-orange-100 text-gold-600'}`}><Check className="size-3.5" strokeWidth={3} /></span>
                    <span className={p.destaque ? 'text-white/95' : 'text-ink-800'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-3xl px-5 text-center text-sm text-ink-700">
        <b>Precisa de mais gente?</b> Dá para somar usuários a qualquer plano. Mas confira: com 4 usuários extras no Básico, o Profissional já sai mais em conta; com 4 extras no Profissional, o Max custa o mesmo e vem com 25 usuários. Quer algo diferente disso? O Customer é montado do seu jeito.
      </p>

      <div className="mx-auto mt-14 max-w-6xl px-5">
        <h3 className="lp-h text-center text-2xl text-ink-900">Compare os planos</h3>
        <CompararCelular />
        <div className="mt-6 hidden overflow-x-auto rounded-3xl md:block shadow-[0_25px_55px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]">
          <table className="w-full min-w-[720px] border-collapse bg-white text-sm">
            <thead>
              <tr className="text-left">
                <th className="sticky left-0 z-10 bg-white p-4 font-bold text-ink-500">Recurso</th>
                {planos.map((p) => (
                  <th key={p.id} className={`p-4 text-center font-bold ${p.destaque ? 'bg-gold-500 text-white' : 'text-ink-900'}`}>
                    {p.nome}
                    {p.promo
                      ? <span className="block text-xs font-semibold"><b className="text-sm">R$ {p.promo}</b> 1º mês · <s className="opacity-80">R$ {p.preco}</s></span>
                      : <span className="block text-xs font-semibold opacity-80">{p.preco ? `R$ ${p.preco}/mês` : 'Sob consulta'}</span>}
                    {p.id !== 'customer' && (
                      <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${p.destaque ? 'bg-white text-gold-600' : 'bg-orange-100 text-ink-900'}`}>{p.usuarios}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
            {comparaGrupos.map((g, gi) => (
              <Fragment key={g.titulo}>
                <tr className="border-t border-[#f1e6db] bg-[#fff8f2]">
                  <th scope="colgroup" colSpan={4} className="sticky left-0 px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-ink-700">{g.titulo}</th>
                  {gi === 0 && (
                    <td rowSpan={comparaGrupos.reduce((n, x) => n + x.linhas.length + 1, 0)} className="w-52 border-l border-[#f1e6db] bg-[#fff8f2] p-6 text-center align-top">
                      <p className="lp-h text-lg text-ink-900">Customizado</p>
                      <p className="mt-2 text-[13px] leading-relaxed text-ink-700">Você escolhe cada função: pode ter menos ou mais do que os outros planos.</p>
                    </td>
                  )}
                </tr>
                {g.linhas.map((linha) => (
                  <tr key={linha.item} className="border-t border-[#f1e6db]">
                    <th scope="row" className="sticky left-0 z-10 bg-white p-4 text-left font-medium text-ink-900">{linha.item}</th>
                    {linha.v.map((v, k) => (
                      <td key={k} className={`p-4 text-center ${planos[k].destaque ? 'bg-orange-50' : ''}`}><Valor v={v} destaque={planos[k].destaque} /></td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 9. Dúvidas ---------------- */
const extraFaq = [
  { q: 'O ERP Divino substitui um gerente?', a: 'Ele assume a parte repetitiva da gerência: distribuir tarefas, cobrar e conferir com foto, controlar o ponto, lembrar de pagamentos e avisar quando algo sai do trilho. As decisões continuam com você.' },
  { q: 'O assistente é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você pode ver e leva até a página certa.' },
]

function Duvidas() {
  return (
    <section id="duvidas" className="bg-[#fff8f2] py-20 sm:py-24">
      <Heading over="Dúvidas" title="Perguntas frequentes" />
      <div className="mx-auto mt-10 max-w-3xl space-y-3 px-5">
        {[...extraFaq, ...faq].map((f) => (
          <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-20px_rgba(14,31,58,.4)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-100 text-gold-500 transition-transform group-open:rotate-45"><Plus className="size-4" /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------------- 10. Contato ---------------- */
function Contato() {
  return (
    <section id="contato" className={`relative overflow-hidden ${GRAD} text-white`}>
      <Wave fill="#fff8f2" className="rotate-180" />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-16 md:grid-cols-[.9fr_1.1fr] md:pb-24">
        <div>
          <h2 className="lp-h text-3xl leading-tight text-balance sm:text-5xl">Coloque o gerente para trabalhar na sua empresa</h2>
          <p className="mt-4 max-w-lg text-lg text-white/90">Conte como é a sua empresa. A gente responde e mostra o {brand.name} funcionando com a sua rotina.</p>
          <img src="/dupla-divino.webp" alt="" width="1200" height="800" className="mt-8 hidden h-auto w-full max-w-[420px] md:block [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]" loading="lazy" />
        </div>
        <ContatoForm />
      </div>
    </section>
  )
}

export function Landing() {
  return (
    <div className="lp">
      <HeroCarrossel
        slides={[
          { id: 'equipe', aba: 'Sua equipe', icone: Users, conteudo: <FacaMais /> },
          { id: 'recursos', aba: 'O que ele faz', icone: LayoutGrid, conteudo: <OQueFaz /> },
          { id: 'compras', aba: 'Compras', icone: ShoppingCart, conteudo: <Compras /> },
          { id: 'pagamentos', aba: 'Pagamentos', icone: Wallet, conteudo: <Pagamentos /> },
          { id: 'visao-geral', aba: 'Visão geral', icone: ChartColumn, conteudo: <VisaoGeral /> },
        ]}
      />
      <Dores />
      <Assistente />
      <ParaQuem />
      <Historia />
      <ProvaSocial />
      <ComoComecar />
      <Planos />
      <Duvidas />
      <Contato />
    </div>
  )
}
