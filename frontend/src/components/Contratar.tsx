import { useEffect } from 'react'
import { ArrowRight, Lock } from 'lucide-react'
import { planos } from '../content'
import { linkCheckout } from '../lib/checkout'
import { evento } from '../lib/consentimento'

const ERP_LOGIN = 'https://admin.divinoerp.com.br/login'

/** Detalhe curto de cada plano na linha (usuários e ponto). */
function detalhe(id: string, usuarios: string) {
  const ponto: Record<string, string> = { profissional: '50 funcionários no ponto', max: 'ponto sem limite de funcionários' }
  return [usuarios.replace(/^Até/, 'até'), ponto[id]].filter(Boolean).join(' · ')
}

/**
 * /contratar: para os botões "Contratar" que não dizem o plano.
 * Cada plano leva direto ao pagamento do Asaas; o Customer é montado com a equipe (formulário).
 */
export function Contratar() {
  useEffect(() => { document.title = 'Contratar — ERP Divino' }, [])
  const pagaveis = planos.filter((p) => linkCheckout(p.id))

  return (
    <div className="min-h-svh bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(255,122,24,.16),transparent_60%)] bg-[#00182b] text-[#f7f9fc]">
      <div className="mx-auto max-w-5xl px-5 pb-16 pt-8">
        <header className="flex items-center justify-between">
          <a href="/" className="text-xl font-extrabold tracking-tight text-white">ERP <span className="text-[#ff7a18]">Divino</span></a>
          <p className="text-sm text-[#a9b8d1]">Já é cliente? <a href={ERP_LOGIN} className="font-bold text-[#ff9b2f] hover:underline">Entrar</a></p>
        </header>

        <h1 className="mt-7 text-[clamp(1.9rem,4.4vw,2.6rem)] font-extrabold leading-tight tracking-tight">Contrate o <span className="text-[#ff7a18]">ERP Divino</span></h1>
        <p className="mt-2 max-w-3xl text-[#a9b8d1]">Escolha o plano e pague com Pix, boleto ou cartão na página segura do Asaas. Depois do pagamento você recebe um e-mail para criar o acesso.</p>

        <div className="mt-6 grid max-w-2xl gap-3">
          {pagaveis.map((p) => {
            const link = linkCheckout(p.id)!
            const valor = p.promo ?? p.preco
            return (
              <div
                key={p.id}
                className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-4 transition-colors sm:flex-nowrap ${
                  p.destaque
                    ? 'border-2 border-[#f2c94c] bg-[linear-gradient(135deg,rgba(242,201,76,.14),rgba(255,122,24,.10))] py-5 shadow-[0_0_0_4px_rgba(242,201,76,.12),0_18px_40px_-12px_rgba(242,201,76,.45)] sm:-mx-2 sm:px-6'
                    : 'border border-white/10 bg-white/[0.03] hover:border-[#ff7a18]/50'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[17px] font-extrabold">{p.nome}{p.destaque && <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-[#f2c94c] px-2.5 py-0.5 align-middle text-[11px] font-extrabold text-[#3a2a00]">★ Mais escolhido</span>}</p>
                  <p className="mt-0.5 text-[13px] text-[#a9b8d1]">{detalhe(p.id, p.usuarios)}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className={`font-extrabold ${p.destaque ? 'text-2xl text-[#f2c94c]' : 'text-xl'}`}>R$ {valor},00</p>
                  <p className="text-xs text-[#a9b8d1]">{p.promo ? `no 1º mês, depois R$ ${p.preco},00/mês` : 'por mês'}</p>
                </div>
                <a
                  href={link}
                  onClick={() => evento('begin_checkout', { currency: 'BRL', value: Number(valor), items: [{ item_name: p.nome }] })}
                  className="inline-flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[linear-gradient(90deg,#ff7a18,#ff9b2f)] px-4 py-2.5 text-sm font-extrabold text-white transition-transform active:scale-[0.97] sm:w-auto"
                >
                  Contratar <ArrowRight className="size-4" />
                </a>
              </div>
            )
          })}
        </div>

        <p className="mt-5 text-sm text-[#a9b8d1]">Precisa de algo sob medida? O plano <b className="text-white">Customer</b> é montado com a gente: <a href="/?assunto=customer#contato" className="text-[#ff9b2f] underline">fale conosco</a>.</p>
        <ol className="mt-3 max-w-2xl list-decimal space-y-1 pl-5 text-[13px] leading-relaxed text-[#a9b8d1]">
          <li>Você escolhe o plano e vai direto para a página segura de pagamento do Asaas.</li>
          <li>Preenche seus dados e paga com Pix, boleto ou cartão.</li>
          <li>Chega um e-mail com o botão <b className="text-white">Criar minha conta</b>: você cria a senha e já entra no sistema.</li>
        </ol>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-[#a9b8d1]"><Lock className="size-3.5" /> Pagamento processado pelo Asaas. Não guardamos dados de cartão.</p>
      </div>
    </div>
  )
}
