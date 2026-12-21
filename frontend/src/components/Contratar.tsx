import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { planos } from '../content'
import { linkCheckout } from '../lib/checkout'
import { evento } from '../lib/consentimento'
import { Footer } from './Footer'
import { Logo } from './Header'

const GRAD = 'bg-[linear-gradient(135deg,#f7a531_0%,#e8701c_35%,#b8500f_62%,#0e1f3a_100%)]'

/**
 * /contratar: para os botões "Contratar" que não dizem o plano.
 * Cada plano leva direto ao pagamento do Asaas; o Customer vai para o formulário (é montado com a equipe).
 */
export function Contratar() {
  useEffect(() => { document.title = 'Contratar — ERP Divino' }, [])

  return (
    <>
      <header className="border-b border-ink-900/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo href="/" />
          <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-ink-950"><ArrowLeft className="size-4" /> Voltar ao site</a>
        </div>
      </header>

      <main className="bg-paper">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:pt-16">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-600">Contratar</p>
          <h1 className="lp-h mt-2 text-[clamp(2rem,4.5vw,3rem)] leading-tight text-ink-950">Escolha o seu plano</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-700">
            Você paga na página segura do Asaas, por Pix, boleto ou cartão. Assim que o pagamento é confirmado, chega um e-mail para criar o acesso da sua empresa.
          </p>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
            {planos.map((p) => {
              const link = linkCheckout(p.id)
              return (
                <article key={p.id} className={`relative flex flex-col rounded-3xl p-7 ${p.destaque ? `${GRAD} text-white shadow-[0_30px_60px_-25px_rgba(184,80,15,.8)]` : 'bg-white shadow-[0_22px_50px_-25px_rgba(14,31,58,.35)] ring-1 ring-[#f1e6db]'}`}>
                  {p.destaque && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink-900 px-4 py-1 text-xs font-bold tracking-wide text-white">Mais escolhido</span>}
                  <h2 className="lp-h text-2xl">{p.nome}</h2>
                  <p className={`mt-2 min-h-[4.5rem] text-sm leading-relaxed ${p.destaque ? 'text-white/90' : 'text-ink-700'}`}>{p.descricao}</p>
                  <div className="mt-4">
                    {p.preco ? (
                      <p className="flex items-end gap-1">
                        <span className="pb-1.5 text-lg font-bold">R$</span>
                        <span className="lp-h text-5xl leading-none">{p.promo ?? p.preco}</span>
                        <span className={`pb-1 text-sm ${p.destaque ? 'text-white/80' : 'text-ink-500'}`}>{p.promo ? '/1º mês' : '/mês'}</span>
                      </p>
                    ) : (
                      <p className="lp-h text-3xl leading-[3rem]">Sob consulta</p>
                    )}
                    <p className={`mt-2 h-6 text-sm ${p.destaque ? 'text-white/85' : 'text-ink-500'}`}>{p.promo ? `depois R$ ${p.preco}/mês` : ''}</p>
                  </div>
                  <p className={`mt-3 text-sm font-bold ${p.destaque ? 'text-white' : 'text-ink-900'}`}>{p.usuarios}</p>
                  <p className={`text-xs ${p.destaque ? 'text-white/80' : 'text-ink-500'}`}>{p.extra ?? 'Preço montado para a sua empresa'}</p>

                  <a
                    href={link ?? '/#contato'}
                    onClick={() => link && evento('begin_checkout', { currency: 'BRL', value: Number(p.promo ?? p.preco), items: [{ item_name: p.nome }] })}
                    className={`mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-bold tracking-wide transition-[background-color,transform] active:scale-[0.97] ${p.destaque ? 'bg-white text-[#c55713] hover:bg-orange-50' : 'bg-gold-500 text-white hover:bg-[#c55713]'}`}
                  >
                    {link ? 'Contratar' : 'Falar com a equipe'} <ArrowRight className="size-4 shrink-0" />
                  </a>

                  <ul className={`mt-6 space-y-2 border-t pt-5 text-sm ${p.destaque ? 'border-white/25' : 'border-[#f1e6db]'}`}>
                    {(p.personalizado ? [p.personalizado] : p.inclui.slice(0, 5)).map((item) => (
                      <li key={item} className="flex gap-2 leading-snug">
                        <Check className={`mt-0.5 size-4 shrink-0 ${p.destaque ? 'text-white' : 'text-gold-500'}`} /> {item}
                      </li>
                    ))}
                    {!p.personalizado && p.inclui.length > 5 && <li className={p.destaque ? 'text-white/80' : 'text-ink-500'}>e mais {p.inclui.length - 5} recursos</li>}
                  </ul>
                </article>
              )
            })}
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-ink-600"><ShieldCheck className="size-4 text-gold-600" /> Pagamento processado pelo Asaas. Sem fidelidade: cancela quando quiser falando com a gente.</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
