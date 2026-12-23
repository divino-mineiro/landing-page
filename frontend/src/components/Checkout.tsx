// /checkout?plano=profissional&ciclo=mensal — página de pagamento do próprio ERP Divino (no lugar da página do Asaas).
// /checkout?plano=customer&funcoes=PONTO,CMV,... — plano Customer montado em /montar-plano: o valor é a soma do que foi escolhido
// (a API calcula com a tabela dela; aqui só mostramos).
// Tela dividida: à esquerda o resumo do plano, à direita os dados e o pagamento (cartão ou PIX, mensal ou anual).
// O cartão vai direto para a API do ERP, que repassa ao Asaas na hora: nada é guardado, nem aqui, nem na API.
import { abrirJuridico } from './PoliticasJuridicas'
import { empresa } from '../lib/empresa'
import { ArrowLeft, Check, CheckCircle2, ChevronDown, Copy, CreditCard, Crown, FileText, LoaderCircle, Lock, QrCode, ShieldCheck, Ticket, Users } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { planos } from '../content'
import { apiPublica } from '../lib/checkout'
import { evento } from '../lib/consentimento'

type Ciclo = 'mensal' | 'anual'
type Forma = 'CARTAO' | 'PIX' | 'BOLETO'
type PrecoCustomer = { codigo: string; nome: string; preco: number; tipo: 'BASE' | 'MENSAL' | 'UNICO' | 'CONSULTA'; modulo: boolean }
type Boleto = { url: string; linhaDigitavel: string | null; vencimento?: string }
type Cupom = { codigo: string; tipo: 'PERCENTUAL' | 'VALOR'; valor: number }
/** O mesmo cálculo da API: % ou R$ sobre a cobrança de hoje, sem deixar abaixo de R$ 5,00 (mínimo do Asaas). */
function descontoCupom(c: Cupom, valor: number) {
  const d = c.tipo === 'PERCENTUAL' ? Math.round(valor * c.valor) / 100 : c.valor
  return Math.max(0, Math.min(d, valor - 5))
}
type PlanoApi = { codigo: string; nome: string; precoMensal: number; precoPrimeiroMes: number | null; precoAnual: number | null; usuariosInclusos: number }
type Pix = { imagem: string; copiaECola: string; expiraEm?: string }
type Estado =
  | { t: 'livre' } | { t: 'enviando' } | { t: 'erro'; msg: string }
  | { t: 'pix'; compra: string; pix: Pix; valor: number }
  | { t: 'boleto'; compra: string; boleto: Boleto; valor: number }
  | { t: 'pago'; email: string }

const CODIGO: Record<string, string> = { basico: 'BASICO', profissional: 'PROFISSIONAL', max: 'MAX', customer: 'CUSTOMER' }
const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const digitos = (v: string) => v.replace(/\D/g, '')
const mascaraDoc = (v: string) => {
  const d = digitos(v).slice(0, 14)
  return d.length <= 11
    ? d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    : d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2')
}
const mascaraCartao = (v: string) => digitos(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ')
const mascaraValidade = (v: string) => digitos(v).slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')
const mascaraCep = (v: string) => digitos(v).slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2')
const mascaraTel = (v: string) => digitos(v).slice(0, 11).replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{1,4})$/, '$1-$2')

function bandeira(numero: string): string | null {
  const n = digitos(numero)
  if (/^4/.test(n)) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard'
  if (/^3[47]/.test(n)) return 'Amex'
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(n)) return 'Elo'
  if (/^(606282|3841)/.test(n)) return 'Hipercard'
  return null
}

const caixa = 'rounded-xl border border-[#d9dee7] bg-white'
const campo = 'w-full bg-transparent px-3.5 py-2.5 text-[15px] lg:py-3 text-ink-900 placeholder:text-[#9aa4b4] outline-none'
const campoSolto = `${caixa} ${campo} transition-[border-color,box-shadow] hover:border-[#b9c2d0] focus:border-[#ec6a12] focus:ring-2 focus:ring-[#ec6a12]/20`
const rotulo = 'mb-1.5 block text-[13px] font-bold text-ink-800'

function Campo({ rot, children, className = '' }: { rot: string; children: ReactNode; className?: string }) {
  return <label className={`block ${className}`}><span className={rotulo}>{rot}</span>{children}</label>
}

export function Checkout() {
  const busca = new URLSearchParams(window.location.search)
  const bruto = (busca.get('plano') ?? 'profissional').toLowerCase()
  const id = bruto === 'pro' ? 'profissional' : bruto
  const ehCustomer = id === 'customer'
  const conteudo = ehCustomer ? planos.find((p) => p.id === 'customer')! : planos.find((p) => p.id === id && p.preco) ?? planos.find((p) => p.id === 'profissional')!
  const [funcoesEscolhidas] = useState(() => (busca.get('funcoes') ?? '').split(',').map((c) => c.trim().toUpperCase()).filter(Boolean))
  const [precosCustomer, setPrecosCustomer] = useState<PrecoCustomer[] | null>(null)
  const [ciclo, setCiclo] = useState<Ciclo>(!ehCustomer && busca.get('ciclo') === 'anual' ? 'anual' : 'mensal')
  const [forma, setForma] = useState<Forma>('CARTAO')
  const [api, setApi] = useState<PlanoApi | null>(null)
  const [estado, setEstado] = useState<Estado>({ t: 'livre' })
  const [doc, setDoc] = useState(''), [tel, setTel] = useState(''), [cartao, setCartao] = useState(''), [validade, setValidade] = useState(''), [cep, setCep] = useState('')
  const [aceite, setAceite] = useState(false)
  const [copiado, setCopiado] = useState(false)
  // Código promocional (cupom criado no painel): desconto só na cobrança de hoje; a API confere de novo ao pagar.
  const [cupomAberto, setCupomAberto] = useState(() => !!busca.get('cupom'))
  const [cupomTexto, setCupomTexto] = useState(() => (busca.get('cupom') ?? '').toUpperCase())
  const [cupom, setCupom] = useState<Cupom | null>(null)
  const [cupomMsg, setCupomMsg] = useState('')
  const [validandoCupom, setValidandoCupom] = useState(false)
  const email = useRef('')

  // Customer: preços de cada função (os mesmos que a API usa para cobrar).
  useEffect(() => {
    if (!ehCustomer) return
    fetch(`${apiPublica()}/publico/customer/precos`).then((r) => (r.ok ? r.json() : null)).then((l: PrecoCustomer[] | null) => setPrecosCustomer(l)).catch(() => undefined)
  }, [ehCustomer])
  const itensCustomer = useMemo(() => (precosCustomer ?? []).filter((p) => funcoesEscolhidas.includes(p.codigo) && p.tipo !== 'BASE'), [precosCustomer, funcoesEscolhidas])
  const baseCustomer = precosCustomer?.find((p) => p.codigo === 'BASE')?.preco ?? 0
  const mensalCustomer = baseCustomer + itensCustomer.filter((p) => p.tipo === 'MENSAL').reduce((s, p) => s + p.preco, 0)
  const unicoCustomer = itensCustomer.filter((p) => p.tipo === 'UNICO').reduce((s, p) => s + p.preco, 0)
  const consultaCustomer = itensCustomer.some((p) => p.tipo === 'CONSULTA')
  const customerVazio = ehCustomer && precosCustomer != null && !itensCustomer.some((p) => p.modulo)

  useEffect(() => {
    if (ehCustomer) return
    fetch(`${apiPublica()}/publico/planos`).then((r) => (r.ok ? r.json() : [])).then((l: PlanoApi[]) => {
      setApi(l.find((p) => p.codigo === CODIGO[conteudo.id]) ?? null)
    }).catch(() => undefined)
  }, [conteudo.id, ehCustomer])

  // Valores: os da API (o que será cobrado); enquanto carrega, os da landing.
  const mensal = api?.precoMensal ?? Number(conteudo.preco)
  const promo = api ? api.precoPrimeiroMes : conteudo.promo ? Number(conteudo.promo) : null
  const anual = api?.precoAnual ?? Number(conteudo.preco) * 10
  const temPromo = ciclo === 'mensal' && promo != null && promo < mensal
  const hojeSemCupom = ehCustomer ? mensalCustomer + unicoCustomer : ciclo === 'anual' ? anual : temPromo ? promo! : mensal
  const desconto = cupom ? descontoCupom(cupom, hojeSemCupom) : 0
  const hoje = Math.round((hojeSemCupom - desconto) * 100) / 100
  const recorrente = ehCustomer ? mensalCustomer : ciclo === 'anual' ? anual : mensal
  const economia = mensal * 12 - anual

  async function aplicarCupom(codigo = cupomTexto) {
    const c = codigo.trim().toUpperCase()
    if (!c) { setCupomMsg('Digite o código promocional.'); return }
    setValidandoCupom(true); setCupomMsg('')
    try {
      const r = await fetch(`${apiPublica()}/publico/cupons/validar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ codigo: c, plano: CODIGO[conteudo.id], ciclo: ciclo.toUpperCase() }) })
      const d = await r.json().catch(() => null)
      if (!r.ok) { setCupom(null); setCupomMsg(r.status === 429 ? 'Muitas tentativas. Aguarde alguns minutos.' : d?.detail || 'Código promocional inválido.'); return }
      setCupom({ codigo: d.codigo, tipo: d.tipo, valor: Number(d.valor) }); setCupomTexto(d.codigo)
    } catch { setCupomMsg('Não foi possível conferir o código agora.') }
    finally { setValidandoCupom(false) }
  }
  // Trocou mensal/anual: o cupom pode não valer mais. Confere de novo (ou aplica o que veio no link ?cupom=).
  useEffect(() => {
    const c = cupom?.codigo ?? (busca.get('cupom') ?? '').toUpperCase()
    if (c) void aplicarCupom(c)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ciclo])

  // PIX e boleto: confere a cada 4 s se o Asaas confirmou.
  useEffect(() => {
    if (estado.t !== 'pix' && estado.t !== 'boleto') return
    const t = window.setInterval(async () => {
      try {
        const r = await fetch(`${apiPublica()}/publico/compras/${estado.compra}`)
        const c = await r.json()
        if (c.situacao === 'PAGA') {
          evento('purchase', { currency: 'BRL', value: estado.valor, items: [{ item_id: conteudo.id, item_name: conteudo.nome }] })
          setEstado({ t: 'pago', email: email.current })
        }
      } catch { /* tenta de novo */ }
    }, 4000)
    return () => window.clearInterval(t)
  }, [estado, conteudo.id, conteudo.nome])

  async function pagar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!aceite) { setEstado({ t: 'erro', msg: 'Para continuar, aceite os termos de uso e a política de privacidade.' }); return }
    const f = new FormData(e.currentTarget)
    const [mes, ano] = validade.split('/')
    email.current = String(f.get('email') ?? '')
    const dados: Record<string, unknown> = {
      plano: CODIGO[conteudo.id], ciclo: ciclo.toUpperCase(), forma, ...(ehCustomer ? { funcoes: funcoesEscolhidas } : {}), ...(cupom ? { cupom: cupom.codigo } : {}),
      empresa: f.get('empresa'), documento: doc, nome: `${String(f.get('nome') ?? '').trim()} ${String(f.get('sobrenome') ?? '').trim()}`.trim(), email: email.current, telefone: tel,
    }
    // CEP e número em toda forma de pagamento: a nota fiscal (NFS-e) exige o endereço de quem compra.
    Object.assign(dados, { cep, numeroEndereco: f.get('numeroEndereco') })
    if (forma === 'CARTAO') Object.assign(dados, {
      cartaoTitular: f.get('titular'), cartaoNumero: cartao, cartaoMes: mes, cartaoAno: ano, cartaoCvv: f.get('cvv'),
    })
    setEstado({ t: 'enviando' })
    evento('begin_checkout', { currency: 'BRL', value: hoje, items: [{ item_id: conteudo.id, item_name: conteudo.nome }] })
    try {
      const r = await fetch(`${apiPublica()}/publico/compras/checkout`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      const c = await r.json().catch(() => ({}))
      if (!r.ok) { setEstado({ t: 'erro', msg: c.detail || 'Não foi possível concluir o pagamento. Confira os dados e tente de novo.' }); return }
      if (c.pix) { setEstado({ t: 'pix', compra: c.compra, pix: c.pix, valor: c.valor }); return }
      if (c.boleto) { setEstado({ t: 'boleto', compra: c.compra, boleto: c.boleto, valor: c.valor }); return }
      evento('purchase', { currency: 'BRL', value: c.valor, items: [{ item_id: conteudo.id, item_name: conteudo.nome }] })
      setEstado({ t: 'pago', email: email.current })
    } catch {
      setEstado({ t: 'erro', msg: 'Sem conexão com o servidor. Tente de novo em instantes.' })
    }
  }

  const marca = useMemo(() => bandeira(cartao), [cartao])
  const travado = estado.t === 'pix' || estado.t === 'boleto' || estado.t === 'pago'

  return (
    <div className="min-h-svh bg-white lg:grid lg:grid-cols-2">
      {/* Resumo (esquerda) */}
      {/* No celular o resumo escuro sai: fica só a parte branca, com o plano numa linha (como nas lojas de app). */}
      <aside className="hidden bg-[#0e1f3a] px-6 py-8 text-white sm:px-10 lg:block lg:min-h-svh lg:py-14">
        <div className="mx-auto max-w-md lg:ml-auto lg:mr-14">
          <a href={ehCustomer ? '/montar-plano' : '/contratar'} className="inline-flex items-center gap-2 text-white/90 hover:text-white" aria-label="Voltar para os planos">
            <ArrowLeft className="size-4" />
            <img src="/divino-d-laranja.webp" alt="" width="28" height="28" className="size-7" />
            <span className="lp-h text-lg">ERP Divino</span>
          </a>
          <p className="mt-8 text-[15px] font-semibold text-white/70">Assinar ERP Divino {conteudo.nome}</p>
          <p className="mt-1 flex items-end gap-2">
            <span className="lp-h text-[2.6rem] leading-none">{!ehCustomer && ciclo === 'anual' ? reais(anual / 12) : reais(hoje)}</span>
            <span className="pb-1 text-sm leading-tight text-white/70">{ehCustomer ? (unicoCustomer > 0 ? <>no<br />1º mês</> : <>por<br />mês</>) : ciclo === 'anual' ? <>por<br />mês</> : temPromo ? <>no<br />1º mês</> : <>por<br />mês</>}</span>
          </p>
          <p className="mt-1.5 text-sm text-white/70">
            {ehCustomer ? (unicoCustomer > 0 ? `depois ${reais(mensalCustomer)} por mês` : 'cobrado todo mês, sem fidelidade') : ciclo === 'anual' ? <><b className="text-white">{reais(anual)} por ano</b>, cobrado de uma vez</> : temPromo ? `depois ${reais(mensal)} por mês` : 'cobrado todo mês, sem fidelidade'}
          </p>

          {!travado && !ehCustomer && (
            <div className="mt-7 inline-grid grid-cols-2 rounded-full bg-white/10 p-1 text-sm font-bold" role="radiogroup" aria-label="Período">
              {(['mensal', 'anual'] as const).map((c) => (
                <button key={c} type="button" role="radio" aria-checked={ciclo === c} onClick={() => setCiclo(c)}
                  className={`rounded-full px-5 py-2 transition-colors ${ciclo === c ? 'bg-white text-[#0e1f3a]' : 'text-white/80 hover:text-white'}`}>
                  {c === 'mensal' ? 'Mensal' : <>Anual <span className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] ${ciclo === c ? 'bg-[#ec6a12] text-white' : 'bg-[#f2c94c] text-[#0e1f3a]'}`}>2 meses grátis</span></>}
                </button>
              ))}
            </div>
          )}

          {ehCustomer ? (
            <>
              <div className="mt-8 border-b border-white/10 pb-5">
                <p className="font-bold">ERP Divino Customer · o plano que você montou</p>
                {customerVazio && <p className="mt-2 rounded-lg bg-red-500/15 p-2.5 text-[13px] text-red-200">Nenhuma função do sistema foi escolhida. <a href="/montar-plano" className="underline">Volte e monte o seu plano</a>.</p>}
                <ul className="mt-3 grid gap-2 text-[13px]">
                  {!itensCustomer.some((p) => p.codigo.startsWith('USUARIOS_')) && (
                    <li className="flex justify-between gap-3 text-[#cfe3ff]"><span className="flex gap-2"><Users className="mt-0.5 size-4 shrink-0 text-[#7cb8ff]" />5 usuários</span><span>grátis</span></li>
                  )}
                  {itensCustomer.map((p) => (
                    <li key={p.codigo} className={`flex justify-between gap-3 ${p.modulo ? 'text-white/80' : p.codigo.startsWith('USUARIOS_') ? 'text-[#cfe3ff]' : 'text-[#f2c94c]'}`}>
                      <span className="flex gap-2">{p.codigo.startsWith('USUARIOS_') ? <Users className="mt-0.5 size-4 shrink-0 text-[#7cb8ff]" /> : p.modulo ? <Check className="mt-0.5 size-4 shrink-0 text-[#ffb366]" /> : <Crown className="mt-0.5 size-4 shrink-0" />}{p.nome}</span>
                      <span className="whitespace-nowrap">{p.tipo === 'CONSULTA' ? 'orçamento' : p.tipo === 'UNICO' ? `${reais(p.preco)} uma vez` : reais(p.preco)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="mt-5 grid gap-3 text-sm">
                <div className="flex justify-between text-white/75"><dt>{precosCustomer?.find((p) => p.codigo === 'BASE')?.nome ?? 'Base'}</dt><dd>{reais(baseCustomer)}</dd></div>
                <div className="flex justify-between"><dt className="font-semibold">Por mês</dt><dd>{reais(mensalCustomer)}</dd></div>
                {unicoCustomer > 0 && <div className="flex justify-between text-[#f2c94c]"><dt>Implantação (uma vez)</dt><dd>+ {reais(unicoCustomer)}</dd></div>}
                <div className="flex justify-between border-t border-white/10 pt-4 text-base font-bold"><dt>Total devido hoje</dt><dd>{reais(hoje)}</dd></div>
              </dl>
              {consultaCustomer && <p className="mt-4 text-[13px] text-white/70">A função sob medida tem orçamento à parte: a equipe fala com você depois da compra.</p>}
            </>
          ) : (
            <>
          <div className="mt-8 flex gap-4 border-b border-white/10 pb-6">
            <img src="/divino-assistente-laranja.png" alt="" width="48" height="48" className="size-12 shrink-0 rounded-xl bg-white object-contain p-1" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className="font-bold">ERP Divino {conteudo.nome}</p>
                <p className="font-bold">{reais(recorrente)}</p>
              </div>
              <p className="mt-0.5 text-[13px] leading-snug text-white/65">{conteudo.descricao} {conteudo.usuarios}.</p>
              <p className="mt-1 text-[13px] text-white/65">{ciclo === 'anual' ? 'Cobrado anualmente' : 'Cobrado mensalmente'}</p>
            </div>
          </div>
          <dl className="mt-5 grid gap-3 text-sm">
            <div className="flex justify-between"><dt className="font-semibold">Subtotal</dt><dd>{reais(ciclo === 'anual' ? mensal * 12 : recorrente)}</dd></div>
            {ciclo === 'anual' && <div className="flex justify-between text-[#f2c94c]"><dt>2 meses grátis</dt><dd>− {reais(economia)}</dd></div>}
            {temPromo && <div className="flex justify-between text-[#f2c94c]"><dt>Promoção do 1º mês</dt><dd>− {reais(mensal - promo!)}</dd></div>}
            {cupom && <div className="flex justify-between text-[#7fe0a6]"><dt>Cupom {cupom.codigo}</dt><dd>− {reais(desconto)}</dd></div>}
            <div className="flex justify-between text-white/65"><dt>Impostos</dt><dd>{reais(0)}</dd></div>
            <div className="flex justify-between border-t border-white/10 pt-4 text-base font-bold"><dt>Total devido hoje</dt><dd>{reais(hoje)}</dd></div>
          </dl>
          <ul className="mt-8 grid gap-2.5 text-[13px] text-white/75">
            {conteudo.inclui.slice(0, 5).map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[#f2c94c]" />{i}</li>)}
          </ul>
            </>
          )}
        </div>
      </aside>

      {/* Pagamento (direita) */}
      <main className="px-5 pt-3 pb-8 sm:px-10 lg:py-14">
        <div className="mx-auto max-w-md lg:ml-14 lg:mr-auto">
          {/* Cabeçalho e resumo curto, só no celular */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between border-b border-[#eceff3] pb-3">
              <a href={ehCustomer ? '/montar-plano' : '/contratar'} className="-ml-1 grid size-10 place-items-center rounded-full text-ink-700 hover:bg-[#f3f5f8]" aria-label="Voltar para os planos"><ArrowLeft className="size-5" /></a>
              <p className="text-[15px] font-extrabold text-ink-900">Finalizar compra</p>
              <img src="/divino-d-laranja.webp" alt="ERP Divino" width="28" height="28" className="size-7" />
            </div>
            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#f6f8fb] p-3">
              <img src="/divino-assistente-laranja.png" alt="" width="44" height="44" className="size-11 shrink-0 rounded-xl bg-white object-contain p-1" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] leading-tight font-extrabold text-ink-900">ERP Divino {ehCustomer ? 'Customer' : conteudo.nome}</p>
                <p className="truncate text-xs text-ink-500">
                  {ehCustomer ? `${itensCustomer.length} ${itensCustomer.length === 1 ? 'item' : 'itens'} · ${reais(mensalCustomer)}/mês`
                    : ciclo === 'anual' ? `Anual · ${reais(anual / 12)}/mês` : temPromo ? `1º mês · depois ${reais(mensal)}/mês` : 'Mensal · sem fidelidade'}
                </p>
              </div>
              <p className="shrink-0 text-[17px] font-extrabold text-ink-900">{reais(hoje)}</p>
            </div>
            {!travado && !ehCustomer && (
              <div className="mt-2.5 grid grid-cols-2 rounded-xl bg-[#f1f3f7] p-1 text-[13px] font-bold" role="radiogroup" aria-label="Período">
                {(['mensal', 'anual'] as const).map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={ciclo === c} onClick={() => setCiclo(c)}
                    className={`rounded-lg py-2 transition-colors ${ciclo === c ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500'}`}>
                    {c === 'mensal' ? 'Mensal' : <>Anual <span className="ml-0.5 text-[11px] text-[#dc5a0c]">2 meses grátis</span></>}
                  </button>
                ))}
              </div>
            )}
            {ehCustomer && (
              <details className="group mt-2.5 rounded-xl border border-[#eceff3] px-3 py-2 text-[13px]">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-ink-700">Ver o que está no plano <ChevronDown className="size-4 transition-transform group-open:rotate-180" /></summary>
                {customerVazio && <p className="mt-2 rounded-lg bg-red-50 p-2 text-red-700">Nenhuma função escolhida. <a href="/montar-plano" className="underline">Monte o seu plano</a>.</p>}
                <ul className="mt-2 grid gap-1.5 text-ink-700">
                  {itensCustomer.map((p) => (
                    <li key={p.codigo} className="flex justify-between gap-3"><span>{p.nome}</span><span className="whitespace-nowrap">{p.tipo === 'CONSULTA' ? 'orçamento' : p.tipo === 'UNICO' ? `${reais(p.preco)} uma vez` : reais(p.preco)}</span></li>
                  ))}
                </ul>
              </details>
            )}
            <div className="mb-6" />
          </div>
          {estado.t === 'pago' ? (
            <div className="pt-10 text-center" role="status">
              <CheckCircle2 className="mx-auto size-16 text-leaf-500" />
              <h1 className="lp-h mt-5 text-3xl text-ink-900">Pagamento confirmado!</h1>
              <p className="mt-3 text-ink-700">Mandamos para <b>{estado.email}</b> o link para você criar o seu acesso ao ERP Divino.</p>
              <p className="mt-2 text-sm text-ink-500">Não chegou em alguns minutos? Olhe o spam ou escreva para contato@divinoerp.com.br.</p>
            </div>
          ) : estado.t === 'boleto' ? (
            <div className="text-center">
              <h1 className="lp-h text-2xl text-ink-900">Seu boleto está pronto</h1>
              <p className="mt-2 text-ink-700">Valor: <b>{reais(estado.valor)}</b>{estado.boleto.vencimento ? <> · vence em <b>{new Date(estado.boleto.vencimento + 'T12:00:00').toLocaleDateString('pt-BR')}</b></> : null}</p>
              <a href={estado.boleto.url} target="_blank" rel="noopener" className="mx-auto mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ec6a12] px-6 py-3.5 font-extrabold text-white hover:bg-[#d65c0c]">
                <FileText className="size-5" /> Abrir o boleto
              </a>
              {estado.boleto.linhaDigitavel && (
                <>
                  <button type="button" onClick={() => { navigator.clipboard?.writeText(estado.boleto.linhaDigitavel ?? ''); setCopiado(true); window.setTimeout(() => setCopiado(false), 2500) }}
                    className="mx-auto mt-4 flex items-center gap-2 rounded-xl border border-[#d9dee7] px-5 py-3 text-sm font-bold text-ink-900 hover:border-[#ec6a12]">
                    {copiado ? <><Check className="size-4 text-leaf-500" /> Código copiado</> : <><Copy className="size-4" /> Copiar código de barras</>}
                  </button>
                  <p className="mx-auto mt-3 max-w-sm break-all rounded-xl bg-[#f6f8fb] p-3 text-left font-mono text-[12px] text-ink-500">{estado.boleto.linhaDigitavel}</p>
                </>
              )}
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-700"><LoaderCircle className="size-4 animate-spin text-[#ec6a12]" /> Esperando a confirmação do banco…</p>
              <p className="mt-2 text-xs text-ink-500">A confirmação do boleto leva até 2 dias úteis. Quando o banco confirmar, o link de acesso chega no seu e-mail.</p>
            </div>
          ) : estado.t === 'pix' ? (
            <div className="text-center">
              <h1 className="lp-h text-2xl text-ink-900">Pague com PIX</h1>
              <p className="mt-2 text-ink-700">Abra o app do seu banco e leia o QR Code, ou copie o código. Valor: <b>{reais(estado.valor)}</b></p>
              <img src={`data:image/png;base64,${estado.pix.imagem}`} alt="QR Code do PIX" width="240" height="240" className="mx-auto mt-6 size-60 rounded-2xl border border-[#d9dee7] p-2" />
              <button type="button" onClick={() => { navigator.clipboard?.writeText(estado.pix.copiaECola); setCopiado(true); window.setTimeout(() => setCopiado(false), 2500) }}
                className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border border-[#d9dee7] px-5 py-3 text-sm font-bold text-ink-900 hover:border-[#ec6a12]">
                {copiado ? <><Check className="size-4 text-leaf-500" /> Código copiado</> : <><Copy className="size-4" /> Copiar código PIX</>}
              </button>
              <p className="mx-auto mt-3 max-w-sm break-all rounded-xl bg-[#f6f8fb] p-3 text-left font-mono text-[11px] text-ink-500">{estado.pix.copiaECola}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-700"><LoaderCircle className="size-4 animate-spin text-[#ec6a12]" /> Esperando a confirmação do pagamento…</p>
              <p className="mt-2 text-xs text-ink-500">Esta tela atualiza sozinha. Depois de pagar, o link de acesso chega no seu e-mail.</p>
            </div>
          ) : (
            <form onSubmit={pagar} noValidate={false}>
              <h1 className="text-[15px] font-bold text-ink-900">Seus dados</h1>
              <div className="mt-3 grid gap-3">
                <Campo rot="Nome da empresa"><input name="empresa" required maxLength={160} autoComplete="organization" className={campoSolto} placeholder="Ex.: Restaurante Sabor da Vila" /></Campo>
                <div className="grid grid-cols-2 gap-3">
                  <Campo rot="CPF ou CNPJ"><input value={doc} onChange={(e) => setDoc(mascaraDoc(e.target.value))} required inputMode="numeric" className={campoSolto} placeholder="Só números" /></Campo>
                  <Campo rot="WhatsApp"><input value={tel} onChange={(e) => setTel(mascaraTel(e.target.value))} required type="tel" inputMode="tel" autoComplete="tel" className={campoSolto} placeholder="(11) 90000-0000" /></Campo>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Campo rot="Nome"><input name="nome" required maxLength={60} autoComplete="given-name" className={campoSolto} placeholder="Seu nome" /></Campo>
                  <Campo rot="Sobrenome"><input name="sobrenome" required maxLength={60} autoComplete="family-name" className={campoSolto} placeholder="Seu sobrenome" /></Campo>
                </div>
                <Campo rot="E-mail para avisos e recibos"><input name="email" type="email" required maxLength={160} autoComplete="email" className={campoSolto} placeholder="voce@empresa.com.br" /></Campo>
                <p className="-mt-1 text-[12px] leading-snug text-ink-500">Aqui chegam a confirmação da compra, os recibos e o link para você criar o seu acesso. O login do sistema você escolhe no cadastro: outro e-mail ou a sua conta Google.</p>
                <div className="grid grid-cols-2 gap-3">
                  <Campo rot="CEP"><input value={cep} onChange={(e) => setCep(mascaraCep(e.target.value))} required inputMode="numeric" autoComplete="postal-code" pattern="\d{5}-?\d{3}" title="CEP com 8 números" className={campoSolto} placeholder="00000-000" /></Campo>
                  <Campo rot="Número e complemento"><input name="numeroEndereco" required maxLength={40} autoComplete="address-line2" className={campoSolto} placeholder="Ex.: 120, sala 3" /></Campo>
                </div>
                <p className="-mt-1 text-[12px] leading-snug text-ink-500">Usamos o endereço para emitir a sua nota fiscal. Rua, bairro e cidade saem pelo CEP.</p>
              </div>

              <h2 className="mt-7 text-[15px] font-bold text-ink-900">Forma de pagamento</h2>
              <div className={`mt-3 overflow-hidden ${caixa}`} role="radiogroup" aria-label="Forma de pagamento">
                <button type="button" role="radio" aria-checked={forma === 'CARTAO'} onClick={() => setForma('CARTAO')} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                  <span className={`grid size-[18px] place-items-center rounded-full border-2 ${forma === 'CARTAO' ? 'border-[#ec6a12]' : 'border-[#b9c2d0]'}`}>{forma === 'CARTAO' && <span className="size-2 rounded-full bg-[#ec6a12]" />}</span>
                  <CreditCard className="size-5 text-ink-700" /><span className="font-bold text-ink-900">Cartão de crédito</span>
                </button>
                {forma === 'CARTAO' && (
                  <div className="grid gap-3 px-4 pb-4">
                    <div>
                      <span className={rotulo}>Dados do cartão</span>
                      <div className={`${caixa} divide-y divide-[#d9dee7] focus-within:border-[#ec6a12] focus-within:ring-2 focus-within:ring-[#ec6a12]/20`}>
                        <div className="flex items-center">
                          <input value={cartao} onChange={(e) => setCartao(mascaraCartao(e.target.value))} required inputMode="numeric" autoComplete="cc-number" aria-label="Número do cartão" className={campo} placeholder="Número do cartão" />
                          <span className="mr-3 shrink-0 rounded-md bg-[#f1f3f7] px-2 py-1 text-[11px] font-extrabold text-ink-700">{marca ?? 'VISA · MASTER · ELO'}</span>
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-[#d9dee7]">
                          <input value={validade} onChange={(e) => setValidade(mascaraValidade(e.target.value))} required inputMode="numeric" autoComplete="cc-exp" aria-label="Validade" className={campo} placeholder="MM / AA" />
                          <input name="cvv" required inputMode="numeric" maxLength={4} autoComplete="cc-csc" aria-label="Código de segurança" className={campo} placeholder="CVV" />
                        </div>
                      </div>
                    </div>
                    <Campo rot="Nome no cartão"><input name="titular" required maxLength={120} autoComplete="cc-name" className={campoSolto} placeholder="Nome e sobrenome" /></Campo>
                  </div>
                )}
                <button type="button" role="radio" aria-checked={forma === 'PIX'} onClick={() => setForma('PIX')} className="flex w-full items-center gap-3 border-t border-[#d9dee7] px-4 py-3.5 text-left">
                  <span className={`grid size-[18px] place-items-center rounded-full border-2 ${forma === 'PIX' ? 'border-[#ec6a12]' : 'border-[#b9c2d0]'}`}>{forma === 'PIX' && <span className="size-2 rounded-full bg-[#ec6a12]" />}</span>
                  <QrCode className="size-5 text-[#32bcad]" /><span className="font-bold text-ink-900">PIX</span>
                </button>
                {forma === 'PIX' && <p className="px-4 pb-4 text-sm text-ink-700">O QR Code aparece no próximo passo. A confirmação é na hora{ciclo === 'anual' ? ' e vale para os 12 meses' : ''}; {ciclo === 'anual' ? 'na renovação' : 'nos próximos meses'} enviamos um novo PIX para o seu e-mail.</p>}
                <button type="button" role="radio" aria-checked={forma === 'BOLETO'} onClick={() => setForma('BOLETO')} className="flex w-full items-center gap-3 border-t border-[#d9dee7] px-4 py-3.5 text-left">
                  <span className={`grid size-[18px] place-items-center rounded-full border-2 ${forma === 'BOLETO' ? 'border-[#ec6a12]' : 'border-[#b9c2d0]'}`}>{forma === 'BOLETO' && <span className="size-2 rounded-full bg-[#ec6a12]" />}</span>
                  <FileText className="size-5 text-ink-700" /><span className="font-bold text-ink-900">Boleto</span>
                </button>
                {forma === 'BOLETO' && <p className="px-4 pb-4 text-sm text-ink-700">O boleto vence em 3 dias. O acesso é liberado quando o banco confirma o pagamento (até 2 dias úteis); {ciclo === 'anual' ? 'na renovação' : 'nos próximos meses'} o boleto chega no seu e-mail.</p>}
              </div>

              <button type="button" role="checkbox" aria-checked={aceite} onClick={() => setAceite((v) => !v)} className="mt-5 flex items-start gap-3 text-left text-[13px] leading-snug text-ink-700">
                <span className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[5px] border-2 transition-colors ${aceite ? 'border-[#ec6a12] bg-[#ec6a12] text-white' : 'border-[#b9c2d0] bg-white'}`}>
                  {aceite && <Check className="size-3" strokeWidth={3.5} />}
                </span>
                <span>
                  Ao assinar, você autoriza o ERP Divino a cobrar {reais(recorrente)} {ciclo === 'anual' ? 'por ano' : 'por mês'}{temPromo ? ` a partir do 2º mês` : ''} até o cancelamento, de acordo com os{' '}
                  <a href="/docs/termos-de-uso.pdf" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} className="font-bold text-[#dc5a0c] underline">termos de uso</a> e a{' '}
                  <a href="/docs/politica-de-privacidade.pdf" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} className="font-bold text-[#dc5a0c] underline">política de privacidade</a>.
                </span>
              </button>

              <div className="mt-5">
                {!cupomAberto && !cupom ? (
                  <button type="button" onClick={() => setCupomAberto(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#f1f3f7] px-4 py-2.5 text-sm font-bold text-ink-900 hover:bg-[#e8ebf1]">
                    <Ticket className="size-4 text-[#ec6a12]" /> Adicionar código promocional
                  </button>
                ) : cupom ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#bfe8cf] bg-[#effaf3] px-4 py-3 text-sm">
                    <span className="flex min-w-0 items-center gap-2 font-bold text-[#1d7a45]"><Ticket className="size-4 shrink-0" /><span className="truncate">{cupom.codigo}</span><span className="font-semibold">· − {reais(desconto)}</span></span>
                    <button type="button" onClick={() => { setCupom(null); setCupomTexto(''); setCupomMsg('') }} className="shrink-0 text-xs font-bold text-ink-500 underline hover:text-ink-900">Remover</button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input value={cupomTexto} onChange={(e) => setCupomTexto(e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30))}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); void aplicarCupom() } }}
                        placeholder="CÓDIGO PROMOCIONAL" aria-label="Código promocional" autoFocus
                        className={`${campoSolto} min-w-0 flex-1 uppercase tracking-wide`} />
                      <button type="button" onClick={() => void aplicarCupom()} disabled={validandoCupom || !cupomTexto}
                        className="shrink-0 rounded-xl bg-ink-900 px-4 text-sm font-bold text-white disabled:opacity-50">{validandoCupom ? <LoaderCircle className="size-4 animate-spin" /> : 'Aplicar'}</button>
                    </div>
                    {cupomMsg && <p className="mt-2 text-xs font-semibold text-red-600" role="alert">{cupomMsg}</p>}
                  </div>
                )}
              </div>

              <dl className="mt-5 grid gap-1.5 border-t border-[#eceff3] pt-4 text-sm lg:hidden">
                {!ehCustomer && ciclo === 'anual' && <div className="flex justify-between text-ink-500"><dt>2 meses grátis</dt><dd>− {reais(economia)}</dd></div>}
                {!ehCustomer && temPromo && <div className="flex justify-between text-ink-500"><dt>Promoção do 1º mês</dt><dd>− {reais(mensal - promo!)}</dd></div>}
                {ehCustomer && unicoCustomer > 0 && <div className="flex justify-between text-ink-500"><dt>Implantação (uma vez)</dt><dd>+ {reais(unicoCustomer)}</dd></div>}
                {cupom && <div className="flex justify-between font-semibold text-[#1d7a45]"><dt>Cupom {cupom.codigo}</dt><dd>− {reais(desconto)}</dd></div>}
                <div className="flex justify-between text-base font-extrabold text-ink-900"><dt>Total hoje</dt><dd>{reais(hoje)}</dd></div>
              </dl>
              {estado.t === 'erro' && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{estado.msg}</p>}
              <button disabled={estado.t === 'enviando' || customerVazio || (ehCustomer && !precosCustomer)} className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#ec6a12] px-6 text-base font-extrabold text-white shadow-[0_14px_28px_-12px_rgba(236,106,18,.8)] transition-colors hover:bg-[#d65c0c] disabled:opacity-70">
                {estado.t === 'enviando' ? <><LoaderCircle className="size-5 animate-spin" /> {forma === 'PIX' ? 'Gerando o PIX…' : forma === 'BOLETO' ? 'Gerando o boleto…' : 'Processando o pagamento…'}</> : forma === 'PIX' ? `Gerar PIX de ${reais(hoje)}` : forma === 'BOLETO' ? `Gerar boleto de ${reais(hoje)}` : `Assinar e pagar ${reais(hoje)}`}
              </button>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-500"><Lock className="size-3.5" /> Pagamento seguro processado pelo Asaas. Não guardamos os dados do cartão.</p>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-ink-500"><ShieldCheck className="size-3.5" /> Sem fidelidade no mensal: cancele quando quiser.</p>
              <p className="mt-4 flex items-center justify-center gap-3 text-xs text-ink-500">
                <span className="font-semibold">Pagamento pelo Asaas</span><span className="h-3 w-px bg-ink-300" aria-hidden />
                <button type="button" onClick={abrirJuridico} className="underline underline-offset-2 hover:text-ink-900">Jurídico</button>
                <span className="h-3 w-px bg-ink-300" aria-hidden />
                <a href="/docs/termos-de-uso.pdf" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink-900">Termos</a>
              </p>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-500">{empresa.razaoSocial} · <span className="whitespace-nowrap">CNPJ {empresa.cnpj}</span></p>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
