// Réplicas de telas do sistema a partir dos prints (v2.2.x). DADOS FICTÍCIOS.
import {
  ArrowDownRight, ArrowLeft, ArrowUpRight, Check, CheckCircle2, ChevronDown, Copy, ExternalLink, LayoutGrid, Megaphone,
  MessageCircle, MoreHorizontal, Pencil, Plus, RefreshCw, Search, SendHorizontal, Trash2, TriangleAlert, X, Clock, IdCard,
} from 'lucide-react'
import type { ReactNode } from 'react'

const card = 'rounded-2xl border border-[#ead9c9] bg-white'

/* ---------- molduras ---------- */
export function Phone({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`relative w-[270px] shrink-0 rounded-[2.4rem] border-[7px] border-[#0b1220] bg-[#0b1220] shadow-[0_35px_60px_-25px_rgba(14,31,58,.6)] ${className}`}>
      <div className={`relative h-[540px] overflow-hidden rounded-[1.9rem] text-left ${dark ? 'bg-[#0b141a]' : 'bg-[#fbf7f3]'}`}>
        <div className={`flex h-7 items-center justify-between px-5 text-[10px] font-semibold ${dark ? 'text-white/80' : 'text-ink-900'}`}>
          <span>13:41</span><span>● ● ▮</span>
        </div>
        {children}
      </div>
    </div>
  )
}

function Dock({ active = 0 }: { active?: number }) {
  const items: [typeof LayoutGrid, string][] = [[LayoutGrid, 'Início'], [Megaphone, 'Mural'], [Clock, 'Meu ponto'], [IdCard, 'Funcionários'], [MoreHorizontal, 'Mais']]
  return (
    <div className="absolute inset-x-2 bottom-2 flex justify-around rounded-2xl border border-[#ead9c9] bg-white py-1.5 text-[8px] font-semibold text-ink-700">
      {items.map(([I, l], i) => (
        <span key={l} className={`flex flex-col items-center gap-0.5 rounded-lg px-1.5 py-0.5 ${i === active ? 'bg-orange-50 text-gold-500' : ''}`}><I className="size-3.5" />{l}</span>
      ))}
    </div>
  )
}

function Qr() {
  const n = 21
  const cells: [number, number][] = []
  let seed = 11
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const f = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
      seed = (seed * 9301 + 49297) % 233280
      if (!f && seed / 233280 > 0.5) cells.push([x, y])
    }
  const F = (x: number, y: number) => (
    <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#111" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#111" /></g>
  )
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-full" aria-label="QR Code ilustrativo">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#111" />)}
      {F(0, 0)}{F(14, 0)}{F(0, 14)}
    </svg>
  )
}

function Barcode() {
  const w = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 1]
  return (
    <div className="flex h-12 items-stretch justify-center gap-[1.5px]">
      {w.map((x, i) => <span key={i} className="bg-ink-900" style={{ width: x * 1.6 }} />)}
    </div>
  )
}

const Field = ({ k, v, children }: { k: string; v?: string; children?: ReactNode }) => (
  <div className="rounded-xl bg-[#f7f1eb] px-3 py-2">
    <p className="text-[8px] font-bold uppercase tracking-wide text-ink-500">{k}</p>
    {v && <p className="text-[12px] font-bold text-ink-900">{v}</p>}
    {children}
  </div>
)

const Badge = ({ children }: { children: ReactNode }) => <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">{children}</span>

/* ---------- PIX ---------- */
export function PixModal() {
  return (
    <div className={`${card} w-full max-w-[400px] p-4 shadow-[0_30px_60px_-25px_rgba(14,31,58,.5)]`}>
      <div className="flex items-start justify-between">
        <div><p className="lp-h text-[15px] text-ink-900">Energia · Dez-2026</p><p className="text-[9px] font-semibold uppercase text-ink-500">Concessionária de energia</p></div>
        <X className="size-4 text-ink-500" />
      </div>
      <div className="mt-3 grid grid-cols-[1fr_7.5rem] gap-3">
        <div className="grid grid-cols-2 gap-2">
          <Field k="Status"><span className="mt-0.5 inline-block"><Badge>Pendente</Badge></span></Field>
          <Field k="Valor" v="R$ 2.318,40" />
          <Field k="Banco" v="Banco Exemplo" />
          <Field k="Vencimento" v="18/12/2026" />
          <div className="col-span-2 rounded-xl bg-[#f7f1eb] px-3 py-2">
            <p className="text-[8px] font-bold uppercase tracking-wide text-ink-500">Chave PIX</p>
            <p className="mt-0.5 flex items-start gap-2 font-mono text-[8.5px] leading-snug break-all text-ink-800">00020101021226900014br.gov.bcb.pix2568exemplo.pix/qr/v2/cobv/0000-0000-ficticio<Copy className="size-3 shrink-0 text-gold-500" /></p>
          </div>
        </div>
        <div className="rounded-xl border border-[#ead9c9] p-2 text-center">
          <div className="aspect-square"><Qr /></div>
          <p className="mt-1 text-[9px] text-ink-700">PIX Copia e Cola</p>
          <p className="text-[9px] font-bold text-gold-500">Copiar código</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-xl bg-gold-500 px-3 py-2 text-[11px] font-bold text-white"><CheckCircle2 className="size-3.5" />Marcar como pago</span>
        <span className="grid size-8 place-items-center rounded-xl border border-[#ead9c9]"><Pencil className="size-3.5 text-ink-700" /></span>
        <span className="grid size-8 place-items-center rounded-xl border border-red-200"><Trash2 className="size-3.5 text-red-500" /></span>
      </div>
    </div>
  )
}

/* ---------- Boleto ---------- */
export function BoletoModal() {
  return (
    <div className={`${card} w-full max-w-[360px] p-4 shadow-[0_30px_60px_-25px_rgba(14,31,58,.5)]`}>
      <div className="flex items-start justify-between">
        <div><p className="lp-h text-[15px] text-ink-900">Frigorífico Exemplo</p><p className="text-[10px] text-ink-500">Detalhes do boleto</p></div>
        <X className="size-4 text-ink-500" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Field k="Fornecedor" v="Frigorífico Exemplo" />
        <Field k="Status"><span className="mt-0.5 inline-block"><Badge>Pendente</Badge></span></Field>
        <Field k="Valor" v="R$ 535,67" />
        <Field k="Vencimento" v="29/12/2026" />
      </div>
      <div className="mt-2 rounded-xl bg-[#f7f1eb] px-3 py-2">
        <p className="text-[8px] font-bold uppercase tracking-wide text-ink-500">Linha digitável / código de barras</p>
        <p className="mt-0.5 flex items-center gap-2 font-mono text-[9px] text-ink-800">23790.00000 00000.000000 00000.000000 1 00000000053567<Copy className="size-3 shrink-0 text-gold-500" /></p>
      </div>
      <div className="mt-2 rounded-xl border border-[#ead9c9] bg-white p-3"><Barcode /></div>
      <div className="mt-3 space-y-1.5 text-center text-[11px] font-bold">
        <p className="flex items-center justify-center gap-1.5 rounded-xl border border-[#ead9c9] py-2 text-ink-800"><Pencil className="size-3.5" />Editar boleto</p>
        <p className="flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 py-2 text-white"><CheckCircle2 className="size-3.5" />Marcar como pago</p>
        <p className="flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 py-2 text-red-600"><Trash2 className="size-3.5" />Excluir boleto</p>
      </div>
    </div>
  )
}

/* ---------- Fornecedor com produtos ---------- */
const produtos = [
  ['Água mineral com gás 500ml 12un', 'R$ 20,52'],
  ['Refrigerante lata 350ml 12un', 'R$ 36,66'],
  ['Refrigerante 1L retornável 12un', 'R$ 47,78'],
  ['Bala de framboesa, display 450g', 'R$ 10,27'],
  ['Bala toffee de leite, display 450g', 'R$ 15,02'],
]
export function FornecedorProdutos() {
  return (
    <div className={`${card} w-full p-4 shadow-[0_30px_60px_-25px_rgba(14,31,58,.4)]`}>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50/50 p-3">
        <span className="grid size-10 place-items-center rounded-full bg-red-500 text-sm font-black text-white">BS</span>
        <div className="min-w-0 flex-1">
          <p className="lp-h text-[14px] text-ink-900">Bebidas Sul</p>
          <span className="mt-0.5 inline-block rounded-full border border-orange-300 bg-orange-100 px-2 text-[9px] font-bold text-gold-600">48 produtos cadastrados</span>
        </div>
        <div className="text-right"><p className="text-[14px] font-bold text-ink-900">R$ 3.912,40</p><p className="text-[9px] text-ink-500">Comprado neste mês</p></div>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-700">Ativo</span>
      </div>
      <p className="mt-3 text-[12px] font-bold text-ink-900">Produtos deste fornecedor</p>
      <div className="mt-2 flex gap-2">
        <span className="flex flex-1 items-center gap-2 rounded-xl border border-[#ead9c9] px-3 py-1.5 text-[10px] text-ink-300"><Search className="size-3" />Pesquisar produto, código ou marca…</span>
        <span className="flex items-center gap-1 rounded-xl border border-[#ead9c9] px-3 py-1.5 text-[10px] text-ink-700">Todas as marcas<ChevronDown className="size-3" /></span>
      </div>
      <div className="mt-2 space-y-1.5">
        {produtos.map(([n, p], i) => (
          <div key={n} className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${i === 0 ? 'border-orange-300 bg-orange-50/60' : 'border-[#ead9c9]'}`}>
            <span className="grid size-7 place-items-center rounded-lg bg-[#f7f1eb] text-[10px]">🥤</span>
            <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-bold text-ink-900">{n}</p><p className="text-[8.5px] text-ink-500">Sem código · CX</p></div>
            <p className="text-[12px] font-bold tabular-nums text-ink-900">{p}</p>
            <Pencil className="size-3 text-ink-500" /><Trash2 className="size-3 text-red-400" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Despesas fixas ---------- */
const despesas = [
  ['CO', 'bg-slate-100 text-slate-600', 'Contabilidade', 'Escritório contábil · mensal'],
  ['DS', 'bg-amber-100 text-amber-700', 'DAS · Simples Nacional', 'Imposto mensal: PIS, COFINS, ICMS, INSS…'],
  ['EN', 'bg-sky-100 text-sky-700', 'Energia elétrica', 'Fornecimento de energia'],
  ['FG', 'bg-emerald-100 text-emerald-700', 'FGTS', 'Recolhimento mensal'],
  ['13', 'bg-orange-100 text-gold-600', 'Décimo terceiro salário', 'Duas parcelas: até 30/11 e 20/12'],
]
export function DespesasFixas() {
  return (
    <div className={`${card} w-full p-4 shadow-[0_30px_60px_-25px_rgba(14,31,58,.4)]`}>
      <div className="flex items-start justify-between">
        <div><p className="text-[9px] text-ink-500">P2P › <b className="text-ink-900">Despesas fixas</b></p><p className="lp-h text-[18px] text-ink-900">Despesas fixas</p></div>
        <span className="flex items-center gap-1 rounded-xl bg-gold-500 px-3 py-1.5 text-[10px] font-bold text-white"><Plus className="size-3" />Cadastrar</span>
      </div>
      <div className="mt-3 divide-y divide-[#f1e6db] rounded-xl border border-[#ead9c9]">
        {despesas.map(([a, c, t, d]) => (
          <div key={t} className="flex items-center gap-3 px-3 py-2.5">
            <span className={`grid size-8 place-items-center rounded-full text-[10px] font-black ${c}`}>{a}</span>
            <div className="min-w-0 flex-1"><p className="text-[11.5px] font-bold text-ink-900">{t}</p><p className="truncate text-[9px] text-ink-500">{d}</p></div>
            <span className="grid size-6 place-items-center rounded-lg border border-orange-200"><Pencil className="size-3 text-gold-500" /></span>
            <span className="grid size-6 place-items-center rounded-lg border border-red-200"><Trash2 className="size-3 text-red-500" /></span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Painel do assistente ---------- */
export function AssistentePainel() {
  const areas = ['Visão geral', 'Equipe e planejamento', 'Atividades e pontuação', 'Tickets', 'Colaboradores', 'Freelancers', 'P2P', 'Controle de Estoque', 'Sistema']
  const linhas = ['6 PIX pendentes, somando R$ 9.430,00.', '2 PIX vencidos, somando R$ 3.120,15.', 'Energia elétrica: R$ 2.318,40 (pendente).']
  return (
    <div className="relative w-full max-w-[360px] pb-16">
      <div className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-[0_35px_60px_-25px_rgba(14,31,58,.55)]">
        <div className="flex items-center gap-3 bg-[linear-gradient(90deg,#e8701c,#f08a2a)] px-4 py-3 text-white">
          <span className="grid size-10 place-items-center rounded-xl border-2 border-white/80 bg-white/10"><img src="/divino-assistente-laranja.png" alt="" width="30" height="30" className="size-7 rounded-md bg-white object-contain" /></span>
          <div className="flex-1"><p className="text-[14px] font-bold">Assistente Divino</p><p className="text-[10px] text-white/85">Ajuda do sistema</p></div>
          <span className="grid size-8 place-items-center rounded-lg bg-white/20"><X className="size-4" /></span>
        </div>
        <div className="space-y-2.5 bg-[#fffaf5] p-3">
          <div className="flex items-start gap-2">
            <img src="/divino-assistente-laranja.png" alt="" width="24" height="24" className="mt-1 size-6 object-contain" />
            <p className="rounded-xl bg-white p-2.5 text-[12px] text-ink-900 shadow-sm">Olá! Onde posso ajudar? Escolha uma área do sistema.</p>
          </div>
          <div className="flex flex-wrap gap-1.5 pl-8">
            {areas.map((a, i) => (
              <span key={a} className={`rounded-full border-2 px-2.5 py-1 text-[10.5px] font-bold ${i === 6 ? 'border-gold-500 bg-gold-500 text-white' : 'border-orange-300 bg-white text-ink-900'}`}>{a}</span>
            ))}
          </div>
          <div className="space-y-1.5 pl-8">
            <p className="text-[11px] text-ink-700">Resumo de <b>P2P › PIX</b>:</p>
            {linhas.map((l) => <p key={l} className="rounded-lg border-l-[3px] border-gold-500 bg-white px-2.5 py-1.5 text-[11px] text-ink-800 shadow-sm">{l}</p>)}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 text-[10.5px] font-bold">
            <span className="flex items-center justify-center gap-1 rounded-xl bg-orange-100 py-2 text-gold-600"><RefreshCw className="size-3" />Atualizar dados</span>
            <span className="flex items-center justify-center gap-1 rounded-xl bg-gold-500 py-2 text-white"><ExternalLink className="size-3" />Me leve até lá</span>
          </div>
        </div>
      </div>
      <span className="absolute right-0 bottom-0 grid size-14 place-items-center rounded-2xl bg-[#e8701c] shadow-[0_12px_24px_-8px_rgba(232,112,28,.8)]">
        <img src="/divino-assistente-laranja.png" alt="" width="40" height="40" className="size-10 rounded-lg bg-white object-contain p-0.5" />
      </span>
    </div>
  )
}

/* ---------- Celular: CMV e boletos ---------- */
export function CmvMobile() {
  return (
    <Phone>
      <div className="space-y-2.5 px-3 pt-1">
        <div className="overflow-hidden rounded-2xl border border-orange-200">
          <div className="grid grid-cols-2 text-[10px]">
            <div className="flex items-center gap-1.5 bg-amber-50 p-2"><TriangleAlert className="size-4 text-amber-600" /><div><b className="text-amber-800">12 pendentes</b><p className="text-[9px] text-amber-700">R$ 15.430,90</p></div></div>
            <div className="flex items-center gap-1.5 bg-red-50 p-2"><TriangleAlert className="size-4 text-red-500" /><div><b className="text-red-700">1 vencido</b><p className="text-[9px] text-red-600">R$ 1.208,30</p></div></div>
          </div>
          <p className="bg-white py-1.5 text-center text-[11px] font-bold text-gold-500">Ver boletos ›</p>
        </div>
        <div className="rounded-2xl border-2 border-orange-200 bg-orange-50/50 p-3">
          <p className="text-[12px] font-bold text-ink-900">Variação de preços (CMV)</p>
          <p className="text-[9px] text-ink-500">Fornecedores e produtos que mudaram de preço</p>
          <p className="mt-2 flex items-center justify-between rounded-xl border border-[#ead9c9] bg-white px-2.5 py-1.5 text-[10px] text-ink-800">Todos os fornecedores<ChevronDown className="size-3 text-gold-500" /></p>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold">
            <span className="flex items-center gap-0.5 rounded-lg bg-red-100 px-2 py-1 text-red-700"><ArrowUpRight className="size-3" />2 subiram</span>
            <span className="flex items-center gap-0.5 rounded-lg bg-emerald-100 px-2 py-1 text-emerald-700"><ArrowDownRight className="size-3" />2 baixaram</span>
            <span className="text-ink-800">2 fornec.</span>
          </div>
          <div className="mt-2 rounded-xl border border-[#ead9c9] bg-white p-2.5">
            <p className="text-[12px] font-bold text-ink-900">Distribuidora Exemplo</p>
            <p className="text-lg font-bold text-red-600">+0,1%</p>
            <p className="text-[9px] text-ink-500">1 produto · 1 subiu · 0 baixaram</p>
          </div>
        </div>
        <div className="rounded-2xl border border-[#ead9c9] bg-white p-3">
          <p className="text-[12px] font-bold text-ink-900">Usuários online</p>
          {['Ana Martins', 'Carlos Lima'].map((n) => (
            <div key={n} className="mt-2 flex items-center gap-2 text-[10px]"><span className="grid size-6 place-items-center rounded-full bg-orange-100 font-bold text-gold-600">{n[0]}</span><b className="flex-1 text-ink-900">{n}</b><span className="flex items-center gap-1 text-ink-500"><span className="size-1.5 rounded-full bg-emerald-500" />Online</span></div>
          ))}
        </div>
      </div>
      <Dock />
    </Phone>
  )
}

/* ---------- Celular: nova solicitação ---------- */
export function SolicitacaoMobile() {
  const itens = [['Pote térmico 500ml 1x100', false], ['Tampa para marmita 1x100', true], ['Saco de lixo 60L 1x100', false]] as const
  return (
    <Phone>
      <div className="mx-2 rounded-2xl bg-white p-3 shadow-sm">
        <div className="flex items-center justify-between"><p className="lp-h text-[14px] text-ink-900">Nova solicitação</p><X className="size-4 text-ink-700" /></div>
        <p className="mt-2 text-[9.5px] text-ink-700">Fornecedor <span className="text-ink-500">(opcional)</span></p>
        <p className="mt-1 flex items-center justify-between rounded-xl border-2 border-orange-300 px-2.5 py-1.5 text-[11px] text-ink-900">EMBALAGENS EXEMPLO<ChevronDown className="size-3 text-gold-500" /></p>
        <p className="mt-2 text-[9.5px] text-ink-700">Produtos ou itens</p>
        <p className="mt-1 flex items-center gap-1.5 rounded-xl border border-[#ead9c9] px-2.5 py-1.5 text-[10px] text-ink-300"><Search className="size-3" />Pesquisar produto…</p>
        <div className="mt-2 space-y-1.5 rounded-xl border-2 border-orange-200 p-1.5">
          {itens.map(([n, on]) => (
            <div key={n} className={`rounded-lg border p-2 ${on ? 'border-orange-400 bg-orange-50' : 'border-[#ead9c9]'}`}>
              <div className="flex items-center gap-2">
                <span className={`grid size-4 place-items-center rounded ${on ? 'bg-blue-600 text-white' : 'border border-ink-300'}`}>{on && <Check className="size-3" strokeWidth={3} />}</span>
                <p className="text-[10.5px] leading-tight font-bold text-ink-900">{n}</p>
              </div>
              {on && <p className="mt-1.5 flex items-center gap-2 text-[9.5px] text-ink-700">Quantidade<span className="flex-1 rounded-lg border-2 border-orange-300 bg-white px-2 py-0.5 text-ink-900">5</span>FD</p>}
            </div>
          ))}
        </div>
        <p className="mt-2.5 rounded-xl bg-gold-500 py-2 text-center text-[11px] font-bold text-white">Enviar solicitação</p>
      </div>
      <Dock active={4} />
    </Phone>
  )
}

/* ---------- Celular: mensagem pronta (WhatsApp) ---------- */
export function MensagemMobile() {
  return (
    <Phone dark>
      <div className="flex items-center gap-2.5 bg-[#1f2c34] px-3 py-2.5 text-white">
        <ArrowLeft className="size-4" />
        <span className="grid size-7 place-items-center rounded-full bg-orange-200 text-[10px] font-bold text-gold-600">EE</span>
        <p className="text-[13px] font-semibold">Embalagens Exemplo</p>
      </div>
      <div className="px-3 pt-4">
        <p className="mx-auto w-fit rounded-md bg-[#1f2c34] px-2 py-0.5 text-[9px] text-white/70">Hoje</p>
      </div>
      <div className="absolute inset-x-2 bottom-3 flex items-end gap-2">
        <div className="flex-1 rounded-2xl bg-[#1f2c34] p-3 text-[11.5px] leading-snug text-white">
          Olá, tudo bem?<br /><br />Desejo fazer uma solicitação contendo:<br /><br />• Tampa para marmita 1x100 — 5 FD<br />• Sacola plástica 38x48 — 2 FD<br /><br />Necessário para 17/12/2026.
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00a884] text-white"><SendHorizontal className="size-4" /></span>
      </div>
    </Phone>
  )
}

/* ---------- Celular: solicitações e compras ---------- */
export function SolicitacoesMobile() {
  const os = [['OS-2026-00021', 'Boa tarde, preciso desses itens.', 'EMBALAGENS EXEMPLO', 'Ana Martins', '17/12/2026', 'R$ 6.820,00'], ['OS-2026-00020', 'Reposição da semana', 'FRIGORÍFICO EXEMPLO', 'Carlos Lima', '15/12/2026', 'R$ 2.415,60']]
  return (
    <Phone>
      <div className="px-3">
        <p className="text-[9px] text-ink-500">P2P › <b className="text-ink-900">Solicitações</b></p>
        <div className="mt-1 flex items-start justify-between gap-2">
          <p className="lp-h text-[17px] leading-tight text-ink-900">Solicitações e compras</p>
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gold-500 text-white"><Plus className="size-4" /></span>
        </div>
        <div className="mt-2 space-y-2">
          {os.map(([n, d, f, s, dt, v]) => (
            <div key={n} className="rounded-2xl border border-[#ead9c9] bg-white p-3">
              <div className="flex items-start justify-between"><b className="text-[11px] text-ink-900">{n}</b><span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[8px] font-bold text-amber-800">Aguardando aprovação</span></div>
              <p className="mt-1 text-[12px] text-ink-900">{d}</p>
              <div className="mt-1.5 grid grid-cols-2 gap-1 text-[8.5px]">
                <div><p className="font-bold uppercase text-ink-500">Fornecedor</p><p className="text-ink-900">{f}</p></div>
                <div><p className="font-bold uppercase text-ink-500">Solicitante</p><p className="text-ink-900">{s}</p></div>
                <div><p className="font-bold uppercase text-ink-500">Necessário</p><p className="text-ink-900">{dt}</p></div>
                <div><p className="font-bold uppercase text-ink-500">Boletos</p><p className="text-ink-900">{v}</p></div>
              </div>
              <div className="mt-2 flex gap-1.5">
                <span className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 py-1.5 text-[10px] font-bold text-emerald-700"><MessageCircle className="size-3" />WhatsApp</span>
                <span className="grid size-7 place-items-center rounded-lg border border-[#ead9c9]"><CheckCircle2 className="size-3 text-ink-700" /></span>
                <span className="grid size-7 place-items-center rounded-lg border border-[#ead9c9]"><Pencil className="size-3 text-ink-700" /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Dock active={4} />
    </Phone>
  )
}
