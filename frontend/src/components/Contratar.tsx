import { useEffect, useState } from 'react'
import { ArrowRight, Check, Lock, Sparkles, Users } from 'lucide-react'
import { planos } from '../content'
import { linkCheckout, linkCheckoutAnual } from '../lib/checkout'
import { evento } from '../lib/consentimento'
import { PlanoCustomer } from './PlanoCustomer'

const ERP_LOGIN = 'https://admin.divinoerp.com.br/login'

/** Número de usuários do plano, para o selo no canto do card ("Até 15 usuários" → "15"). */
/** "Até 5 usuários" → "até 5 usuários" (sem mexer no R$). */
const minusculaInicial = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)

/**
 * Plano anual: total por ano = 10 mensalidades (2 meses grátis). Customer não tem.
 * Os mesmos valores estão na API (planos.preco_anual, V72), que cria o link anual no Asaas.
 */
const ANUAL: Record<string, number> = { basico: 970, profissional: 1970, max: 2970 }
const reais = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })

const numeroUsuarios = (u: string) => u.match(/\d+/)?.[0] ?? ''

/** Visual do botão de cada plano: Básico discreto, Profissional (destaque) amarelo, Max laranja. */
const BOTAO: Record<string, string> = {
  basico: 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15',
  profissional: 'bg-[#f2c94c] text-[#2b1f00] shadow-[0_10px_24px_-10px_rgba(242,201,76,.8)] hover:bg-[#f5d466]',
  max: 'bg-[linear-gradient(90deg,#ff7a18,#ff9b2f)] text-white shadow-[0_10px_24px_-10px_rgba(255,122,24,.8)] hover:brightness-105',
}

/**
 * /contratar: para os botões "Contratar" que não dizem o plano.
 * Cards lado a lado (inspirado na página de planos do Mimo). Cada plano leva direto ao pagamento do Asaas;
 * no Max o botão principal é o teste grátis de 7 dias (/max/teste); o Customer tem a aba dele e abre /montar-plano.
 */
export function Contratar() {
  useEffect(() => { document.title = 'Contratar — ERP Divino' }, [])
  const pagaveis = planos.filter((p) => linkCheckout(p.id))
  const customer = planos.find((p) => p.id === 'customer')
  const [ciclo, setCiclo] = useState<'mensal' | 'anual' | 'customer'>('mensal')
  const anual = ciclo === 'anual'
  const sobMedida = ciclo === 'customer'

  return (
    <div className="min-h-svh overflow-x-hidden bg-[#00182b] bg-[radial-gradient(900px_520px_at_15%_-5%,rgba(255,122,24,.18),transparent_60%),radial-gradient(900px_600px_at_95%_10%,rgba(59,91,219,.22),transparent_60%)] text-[#f7f9fc]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <header className="flex items-center justify-between">
          <a href="/" className="text-xl font-extrabold tracking-tight text-white">ERP <span className="text-[#ff7a18]">Divino</span></a>
          <p className="text-sm text-[#a9b8d1]">Já é cliente? <a href={ERP_LOGIN} className="font-bold text-[#ff9b2f] hover:underline">Entrar</a></p>
        </header>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h1 className="text-[clamp(1.9rem,4.6vw,2.9rem)] font-extrabold leading-tight tracking-tight">Escolha o plano da sua <span className="text-[#ff7a18]">empresa</span></h1>
          <p className="mt-3 text-[#a9b8d1]">{sobMedida ? 'Marque só o que a sua empresa usa e envie para a equipe. Ela responde com uma proposta feita para você.' : 'Pague com Pix, boleto ou cartão na página segura do Asaas. Depois do pagamento, chega um e-mail para você criar o acesso.'}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm font-semibold text-[#ffd9b8]">
            <Sparkles className="size-4 text-[#f2c94c]" /> {sobMedida ? 'Com Suporte VIP e serviços exclusivos' : anual ? 'No anual você paga 10 meses e leva 12' : 'Profissional por R$ 47 no 1º mês · Max com 7 dias grátis'}
          </p>
          <div className="mx-auto mt-6 flex w-fit rounded-full border border-white/15 bg-white/[0.04] p-1.5" role="tablist" aria-label="Planos">
            {(['mensal', 'anual', 'customer'] as const).map((c) => (
              <button key={c} type="button" role="tab" aria-selected={ciclo === c} onClick={() => setCiclo(c)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-sm sm:gap-2 sm:px-7 sm:text-[15px] font-bold transition-colors ${ciclo === c ? 'bg-[linear-gradient(90deg,#ff7a18,#ff9b2f)] text-white shadow-[0_8px_20px_-10px_rgba(255,122,24,.9)]' : 'text-[#c9d5e8] hover:text-white'}`}>
                {c === 'mensal' ? 'Mensal' : c === 'anual' ? 'Anual' : 'Customer'}
                {c === 'anual' && <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold sm:px-2 sm:text-[11px] ${ciclo === c ? 'bg-white/25 text-white' : 'bg-[#f2c94c] text-[#2b1f00]'}`}>2 meses grátis</span>}
              </button>
            ))}
          </div>
        </div>

        {sobMedida && customer && <PlanoCustomer descricao={customer.personalizado} cta={customer.cta} />}

        {!sobMedida && <div className="relative mt-24 grid gap-6 md:mt-28 md:grid-cols-3 md:items-stretch">
          {/* A dupla do ERP Divino espiando por cima do primeiro card */}
          <img
            src="/dupla-divino.webp" alt="" aria-hidden width={1200} height={800}
            className="pointer-events-none absolute -top-[92px] left-3 z-0 w-[190px] select-none [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] md:-top-[118px] md:left-4 md:w-[240px]"
          />

          {pagaveis.map((p) => {
            const link = linkCheckout(p.id)!
            const valor = p.promo ?? p.preco
            const totalAno = ANUAL[p.id]
            const destaque = p.destaque
            return (
              <article
                key={p.id}
                className={`relative z-10 flex flex-col rounded-[26px] p-6 md:p-7 ${
                  destaque
                    ? 'border-[3px] border-[#f2c94c] bg-[linear-gradient(160deg,#16304f,#0b2238_60%,#1d2a3a)] shadow-[0_24px_60px_-20px_rgba(242,201,76,.45)]'
                    : 'border border-white/15 bg-[#0a2440]/90 backdrop-blur'
                }`}
              >
                {destaque && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f2c94c] px-3 py-1 text-xs font-extrabold text-[#2b1f00]">★ Mais escolhido</span>
                )}
                <div className="flex items-start justify-between gap-3">
                  <h2 className={`text-2xl font-extrabold tracking-tight ${p.id === 'max' ? 'text-[#ff9b2f]' : destaque ? 'text-[#f2c94c]' : 'text-white'}`}>{p.nome}</h2>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 text-xs font-bold text-[#c9d5e8]" title={p.usuarios}>
                    <Users className="size-3.5" /> {numeroUsuarios(p.usuarios)}
                  </span>
                </div>
                <p className="mt-2 min-h-[3rem] text-[15px] leading-relaxed text-[#a9b8d1]">{p.descricao}</p>

                {anual ? (
                <div className="mt-5">
                  <p className="font-extrabold leading-none tracking-tight"><span className="align-top text-lg">R$ </span><span className="text-[2.6rem]">{reais(totalAno / 12)}</span><span className="ml-1 text-base font-semibold text-[#a9b8d1]">/mês</span></p>
                  <p className="mt-1.5 text-[13px] text-[#c9d5e8]"><b>R$ {reais(totalAno)} por ano</b> · <s className="opacity-70">R$ {reais(Number(p.preco) * 12)}</s></p>
                  <p className="text-[13px] text-[#c9d5e8]">{minusculaInicial(p.usuarios)}{p.extra && ` · ${minusculaInicial(p.extra)}`}</p>
                </div>
                ) : (
                <div className="mt-5">
                  <p className="font-extrabold leading-none tracking-tight"><span className="align-top text-lg">R$ </span><span className="text-[2.6rem]">{valor}</span>{!p.promo && <span className="ml-1 text-base font-semibold text-[#a9b8d1]">/mês</span>}</p>
                  <p className="mt-1.5 text-[13px] text-[#c9d5e8]">{p.promo ? <>no 1º mês · depois <b>R$ {p.preco}/mês</b></> : minusculaInicial(p.usuarios)}</p>
                  <p className="text-[13px] text-[#c9d5e8]">{p.promo ? `${minusculaInicial(p.usuarios)} · ` : ''}{p.extra && minusculaInicial(p.extra)}</p>
                </div>
                )}

                {/* No Max o botão é o teste grátis de 7 dias (/max/teste). */}
                <a
                  href={anual ? linkCheckoutAnual(p.id)! : p.id === 'max' ? '/max/teste' : link}
                  onClick={() => (anual || p.id !== 'max') && evento('begin_checkout', { currency: 'BRL', value: anual ? totalAno : Number(valor), items: [{ item_name: anual ? `${p.nome} anual` : p.nome }] })}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-3 text-[15px] font-extrabold transition-transform active:scale-[0.98] ${BOTAO[p.id] ?? BOTAO.max}`}
                >
                  {anual ? `Assinar o ${p.nome} anual` : p.id === 'max' ? 'Começar teste grátis de 7 dias' : p.promo ? `Começar por R$ ${p.promo}` : `Contratar o ${p.nome}`} <ArrowRight className="size-4" />
                </a>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[15px] font-bold text-white">{p.base ? p.base.replace(/,? mais:$/, ', e mais:') : 'O que vem:'}</p>
                  <ul className="mt-3 space-y-2.5">
                    {p.inclui.map((i) => (
                      <li key={i} className="flex gap-2.5 text-[14.5px] leading-snug text-[#dbe4f2]">
                        <Check className={`mt-0.5 size-4 flex-none ${destaque ? 'text-[#f2c94c]' : 'text-[#ff9b2f]'}`} strokeWidth={3} /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>}

        {!sobMedida && customer && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[26px] border border-white/15 bg-white/[0.03] p-6 md:p-7">
            <div className="max-w-2xl">
              <h2 className="text-xl font-extrabold">{customer.nome} <span className="ml-1 text-base font-semibold text-[#a9b8d1]">· sob consulta</span></h2>
              <p className="mt-1 text-[15px] text-[#a9b8d1]">{customer.personalizado}</p>
            </div>
            <a href="/montar-plano" className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-5 py-3 text-[15px] font-extrabold text-white ring-1 ring-white/15 hover:bg-white/15">
              {customer.cta} <ArrowRight className="size-4" />
            </a>
          </div>
        )}

        <div className="mt-10 grid gap-4 text-[13px] leading-relaxed text-[#a9b8d1] md:grid-cols-3">
          {(sobMedida ? ['Você marca as funções e os serviços exclusivos que quer.',
            'Salva o seu plano e envia para a equipe com o seu nome e e-mail.',
            'A equipe analisa o que você marcou e responde no seu e-mail.'] : ['Você escolhe o plano e vai direto para a página segura de pagamento do Asaas.',
            'Preenche seus dados e paga com Pix, boleto ou cartão.',
            'Chega um e-mail com o botão Criar minha conta: você cria a senha e já entra no sistema.']).map((t, i) => (
            <p key={t} className="flex gap-3"><span className="grid size-7 flex-none place-items-center rounded-full bg-[#ff7a18]/15 text-sm font-extrabold text-[#ff9b2f]">{i + 1}</span>{t}</p>
          ))}
        </div>
        {!sobMedida && <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#a9b8d1]"><Lock className="size-3.5" /> Pagamento processado pelo Asaas. Não guardamos dados de cartão.</p>}
      </div>
    </div>
  )
}
