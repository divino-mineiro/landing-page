// /max/teste: 7 dias grátis do Max. Cadastra a empresa e o cartão; a 1ª mensalidade só é cobrada no 8º dia.
// O cartão vai direto para a API do ERP, que repassa ao Asaas na hora (nada é guardado: nem aqui, nem na API).
import { ArrowLeft, CheckCircle2, CreditCard, Lock, LoaderCircle, Mail } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Logo } from '../components/Header'
import { evento } from '../lib/consentimento'
import { apiPublica } from '../lib/checkout'
import { oferta } from './max'

const campo = 'w-full rounded-xl border border-[#f0dfcf] bg-[#fffaf6] px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-300 outline-none transition-[border-color,box-shadow] hover:border-[#e8c9ad] focus:border-[#ec6a12] focus:bg-white focus:ring-2 focus:ring-[#ec6a12]/25'
const rotulo = 'mb-1.5 block text-sm font-bold text-ink-900'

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

function Campo({ rot, children, className = '' }: { rot: string; children: ReactNode; className?: string }) {
  return <label className={className}><span className={rotulo}>{rot}</span>{children}</label>
}

type Estado = { t: 'livre' } | { t: 'enviando' } | { t: 'erro'; msg: string } | { t: 'ok'; email: string; cobranca: string }

export function TesteMax() {
  const [estado, setEstado] = useState<Estado>({ t: 'livre' })
  const [doc, setDoc] = useState(''), [cartao, setCartao] = useState(''), [validade, setValidade] = useState(''), [cep, setCep] = useState('')
  const [aceite, setAceite] = useState(false)

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!aceite) { setEstado({ t: 'erro', msg: 'Para começar, aceite os termos de uso.' }); return }
    const f = new FormData(e.currentTarget)
    const [mes, ano] = validade.split('/')
    const dados = {
      plano: 'MAX', empresa: f.get('empresa'), documento: doc, nome: f.get('nome'), email: f.get('email'), telefone: f.get('telefone'),
      cep, numeroEndereco: f.get('numeroEndereco'), cartaoTitular: f.get('titular'), cartaoNumero: cartao, cartaoMes: mes, cartaoAno: ano,
      cartaoCvv: f.get('cvv'),
    }
    setEstado({ t: 'enviando' })
    try {
      const r = await fetch(`${apiPublica()}/publico/compras/teste`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      const corpo = await r.json().catch(() => ({}))
      if (!r.ok) { setEstado({ t: 'erro', msg: corpo.detail || 'Não foi possível começar o teste. Confira os dados e tente de novo.' }); return }
      evento('sign_up', { method: 'teste_gratis_max', value: 0, currency: 'BRL' })
      const [a, m, d] = String(corpo.primeiraCobranca).split('-')
      setEstado({ t: 'ok', email: String(dados.email), cobranca: `${d}/${m}/${a}` })
    } catch {
      setEstado({ t: 'erro', msg: 'Sem conexão com o servidor. Tente de novo em instantes.' })
    }
  }

  return (
    <div className="min-h-svh bg-[radial-gradient(120%_90%_at_15%_0%,#ffa53a_0%,#f27a14_40%,#dc5a0c_100%)] pb-16 text-white">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Logo light href={null} />
        <a href="/max" className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:underline"><ArrowLeft className="size-4" /> Voltar</a>
      </header>
      <main className="mx-auto grid max-w-5xl gap-8 px-5 pt-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="lg:pt-6">
          <span className="inline-flex rounded-full bg-[#0e1f3a] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.14em]">Plano Max</span>
          <h1 className="lp-h mt-5 text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[1.05] text-balance">7 dias grátis, com tudo liberado.</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/95">
            Use o Max completo por uma semana. O cartão é só validado agora: a primeira mensalidade de <b>R$ {oferta.preco}</b> é cobrada no 8º dia.
          </p>
          <ul className="mt-7 grid gap-3 text-[15px] font-semibold">
            <li className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0" /> O convite para criar a sua conta chega no e-mail na hora.</li>
            <li className="flex gap-3"><CreditCard className="mt-0.5 size-5 shrink-0" /> Não gostou? Avise a gente antes do 8º dia e nada é cobrado.</li>
            <li className="flex gap-3"><Lock className="mt-0.5 size-5 shrink-0" /> O cartão vai direto para o ambiente de pagamento (Asaas): não guardamos os dados.</li>
          </ul>
          <p className="mt-6 text-sm text-white/85">Um teste por empresa (CPF/CNPJ) e por e-mail.</p>
        </div>

        {estado.t === 'ok' ? (
          <div className="rounded-3xl bg-white p-8 text-center text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)]" role="status">
            <CheckCircle2 className="mx-auto size-14 text-leaf-500" />
            <p className="lp-h mt-4 text-3xl">Seu teste começou!</p>
            <p className="mt-3 text-ink-700">Mandamos o convite para <b>{estado.email}</b>. Abra o e-mail e crie a sua senha para entrar.</p>
            <p className="mt-3 text-ink-700">A primeira mensalidade de R$ {oferta.preco} será cobrada em <b>{estado.cobranca}</b>.</p>
            <p className="mt-5 text-sm text-ink-500">Não chegou? Olhe o spam ou fale com a gente: contato@divinoerp.com.br</p>
          </div>
        ) : (
          <form onSubmit={enviar} className="rounded-3xl bg-white p-6 text-ink-900 shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)] sm:p-8">
            <h2 className="lp-h text-2xl">Sua empresa</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Campo rot="Nome da empresa *" className="sm:col-span-2"><input name="empresa" required maxLength={160} autoComplete="organization" className={campo} placeholder="Ex.: Restaurante Sabor da Vila" /></Campo>
              <Campo rot="CPF ou CNPJ *"><input value={doc} onChange={(e) => setDoc(mascaraDoc(e.target.value))} required inputMode="numeric" className={campo} placeholder="00.000.000/0000-00" /></Campo>
              <Campo rot="Seu nome *"><input name="nome" required maxLength={120} autoComplete="name" className={campo} placeholder="Nome e sobrenome" /></Campo>
              <Campo rot="E-mail *"><input name="email" type="email" required maxLength={160} autoComplete="email" className={campo} placeholder="voce@empresa.com.br" /></Campo>
              <Campo rot="WhatsApp *"><input name="telefone" type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" className={campo} placeholder="(11) 90000-0000" /></Campo>
            </div>
            <h2 className="lp-h mt-7 flex items-center gap-2 text-2xl"><CreditCard className="size-6 text-[#ec6a12]" /> Cartão de crédito</h2>
            <p className="mt-1 text-sm text-ink-700">Nada é cobrado hoje. A 1ª mensalidade cai no 8º dia.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-6">
              <Campo rot="Nome impresso no cartão *" className="sm:col-span-6"><input name="titular" required maxLength={120} autoComplete="cc-name" className={campo} placeholder="Como está no cartão" /></Campo>
              <Campo rot="Número do cartão *" className="sm:col-span-6"><input value={cartao} onChange={(e) => setCartao(mascaraCartao(e.target.value))} required inputMode="numeric" autoComplete="cc-number" className={campo} placeholder="0000 0000 0000 0000" /></Campo>
              <Campo rot="Validade *" className="sm:col-span-3"><input value={validade} onChange={(e) => setValidade(mascaraValidade(e.target.value))} required inputMode="numeric" autoComplete="cc-exp" className={campo} placeholder="MM/AA" /></Campo>
              <Campo rot="CVV *" className="sm:col-span-3"><input name="cvv" required inputMode="numeric" maxLength={4} autoComplete="cc-csc" className={campo} placeholder="123" /></Campo>
              <Campo rot="CEP do titular *" className="sm:col-span-3"><input value={cep} onChange={(e) => setCep(mascaraCep(e.target.value))} required inputMode="numeric" autoComplete="postal-code" className={campo} placeholder="00000-000" /></Campo>
              <Campo rot="Número do endereço *" className="sm:col-span-3"><input name="numeroEndereco" required maxLength={20} className={campo} placeholder="Ex.: 120" /></Campo>
            </div>
            <button type="button" role="checkbox" aria-checked={aceite} onClick={() => setAceite((v) => !v)}
              className="mt-6 flex items-start gap-3 text-left text-sm text-ink-700">
              <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors ${aceite ? 'border-[#ec6a12] bg-[#ec6a12] text-white' : 'border-[#e8c9ad] bg-white'}`}>
                {aceite && <svg viewBox="0 0 12 12" className="size-3"><path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </span>
              <span>Li e aceito os <a href="/docs/termos-de-uso.pdf" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} className="font-bold text-[#dc5a0c] underline">termos de uso</a> e autorizo a cobrança de R$ {oferta.preco}/mês a partir do 8º dia.</span>
            </button>
            {estado.t === 'erro' && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{estado.msg}</p>}
            <button disabled={estado.t === 'enviando'} className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#ec6a12] px-6 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_16px_30px_-12px_rgba(236,106,18,.8)] transition-colors hover:bg-[#d65c0c] disabled:opacity-70">
              {estado.t === 'enviando' ? <><LoaderCircle className="size-5 animate-spin" /> Validando o cartão...</> : 'Começar meus 7 dias grátis'}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-500"><Lock className="size-3.5" /> Conexão segura. Pagamento processado pelo Asaas.</p>
          </form>
        )}
      </main>
    </div>
  )
}
