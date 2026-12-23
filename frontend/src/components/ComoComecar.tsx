import { ArrowRight, CreditCard, MailCheck, Rocket, UsersRound, type LucideIcon } from 'lucide-react'

/**
 * Como começar em 1 dia: os passos reais da compra até o primeiro uso (conferidos no checkout, no e-mail de
 * convite e nas telas de Usuários e Grupos do ERP). Os serviços do Customer são os "exclusivos" da tabela de preços.
 */
const passos: { icone: LucideIcon; titulo: string; texto: string }[] = [
  { icone: CreditCard, titulo: 'Contrate pelo site', texto: 'Escolha o plano e pague no cartão, Pix ou boleto. No cartão e no Pix, a confirmação sai em instantes.' },
  { icone: MailCheck, titulo: 'Crie o seu acesso', texto: 'O link chega no seu e-mail logo depois do pagamento. Você cria o login com e-mail e senha ou com a sua conta Google.' },
  { icone: UsersRound, titulo: 'Cadastre a equipe', texto: 'Cadastre as pessoas e escolha o que cada grupo vê. A equipe entra pelo portal dos colaboradores, no celular ou no computador.' },
  { icone: Rocket, titulo: 'Comece a operar', texto: 'Tudo o que o seu plano inclui já funciona no mesmo dia, sem instalar nada: é só abrir no navegador do celular ou do computador.' },
]

export function ComoComecar() {
  return (
    <section id="como-comecar" className="bg-[#fffaf6] py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-sm font-bold text-gold-500">Sem implantação demorada</p>
        <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">Como começar em 1 dia</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-700">Da compra até a equipe usando, em quatro passos.</p>
      </div>
      <ol className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {passos.map(({ icone: Icone, titulo, texto }, i) => (
          <li key={titulo} className="relative flex flex-col rounded-3xl border border-[#f1e6db] bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#fff2e7] text-[#e8701c]"><Icone className="size-5" /></span>
              <span className="text-sm font-extrabold text-gold-500">Passo {i + 1}</span>
            </div>
            <p className="mt-4 text-[17px] font-extrabold leading-snug text-ink-900">{titulo}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{texto}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-8 max-w-3xl px-5 text-center text-[15px] leading-relaxed text-ink-700">
        Quer ajuda? No plano <b>Customer</b> dá para incluir o <b>cadastro inicial feito por nós</b>, o <b>treinamento da equipe</b> e o <b>suporte VIP</b>.{' '}
        <a href="/montar-plano" className="inline-flex items-center gap-1 font-bold text-[#e8701c] hover:underline">Montar meu plano <ArrowRight className="size-4" /></a>
      </p>
    </section>
  )
}
