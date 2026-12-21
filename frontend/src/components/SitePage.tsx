import { useEffect } from 'react'
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react'
import { brand } from '../content'
import { Footer } from './Footer'
import { Logo } from './Header'

export const pages = {
  '/sugestoes': {
    title: 'Sugestões',
    intro: 'Conte o que podemos melhorar no ERP Divino.',
    sections: [
      { title: 'Sua opinião importa', text: 'Envie ideias de novas funcionalidades, melhorias ou dificuldades encontradas. Diga qual área do ERP você utiliza e o que facilitaria sua rotina.' },
      { title: 'Antes de enviar', text: 'Evite incluir senhas, dados de clientes ou documentos pessoais. Use um dos canais disponíveis abaixo para compartilhar sua sugestão.' },
    ],
    message: 'Olá! Tenho uma sugestão para o ERP Divino. ',
  },
  '/termos-de-uso': {
    title: 'Termos de uso',
    intro: 'Informações sobre a utilização deste site.',
    sections: [
      { title: 'Finalidade', text: 'Esta página apresenta o ERP Divino, seus recursos e o canal de contato com a nossa equipe.' },
      { title: 'Contratação', text: 'Os recursos contratados, valores e condições de serviço dependem das condições comerciais e dos termos disponibilizados pela equipe na contratação.' },
      { title: 'Uso dos canais de contato', text: 'Utilize os canais de atendimento para assuntos relacionados ao produto. Não envie credenciais ou informações de terceiros sem autorização.' },
      { title: 'Documento oficial', text: 'Solicite à equipe os termos aplicáveis à sua contratação antes de aderir ao serviço.' },
    ],
    message: 'Olá! Gostaria de consultar os termos de uso do ERP Divino.',
  },
  '/privacidade': {
    title: 'Privacidade',
    intro: 'Informações sobre privacidade e canais de atendimento.',
    sections: [
      { title: 'Contato pela landing page', text: 'Os botões de contato direcionam ao WhatsApp ou ao seu aplicativo de e-mail, quando esses canais estiverem configurados. O envio ocorre no aplicativo escolhido.' },
      { title: 'Cookies', text: 'O site usa cookies necessários para funcionar e para guardar a sua escolha sobre cookies. Cookies de análise (Google Analytics) e de marketing (Google Ads) só são ativados se você permitir no aviso de cookies. Você pode mudar a escolha a qualquer momento pelo link Cookies no rodapé.' },
      { title: 'Dados compartilhados', text: 'Envie somente as informações necessárias para o atendimento. Evite compartilhar senhas, documentos pessoais ou dados de terceiros.' },
      { title: 'Privacidade no ERP', text: 'Solicite à equipe o aviso de privacidade específico do sistema contratado, incluindo identificação do responsável pelos dados, finalidades e procedimentos de atendimento.' },
      { title: 'Dúvidas e solicitações', text: 'Use um dos canais abaixo para encaminhar uma questão de privacidade.' },
    ],
    message: 'Olá! Gostaria de tratar de uma questão de privacidade do ERP Divino.',
  },
} as const

type PagePath = keyof typeof pages
export function isSitePage(path: string): path is PagePath {
  return Object.prototype.hasOwnProperty.call(pages, path)
}

export function SitePage({ path }: { path: PagePath }) {
  const page = pages[path]
  const message = encodeURIComponent(page.message)
  useEffect(() => { document.title = page.title + ' — ERP Divino' }, [page.title])

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="border-b border-ink-900/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          <a href="/" className="flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-gold-600"><ArrowLeft size={16} /> Voltar ao site</a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">{page.title}</h1>
        <p className="mt-3 text-lg text-ink-700">{page.intro}</p>
        <div className="mt-8 space-y-6 border-t border-ink-900/10 pt-6">
          {page.sections.map(section => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-ink-950">{section.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-700">{section.text}</p>
            </section>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {brand.whatsapp && <a className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-3 font-semibold text-white" href={`https://wa.me/${brand.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp</a>}
          {brand.email && <a className="inline-flex items-center gap-2 rounded-xl border border-ink-900/15 px-4 py-3 font-semibold text-ink-900" href={`mailto:${brand.email}?subject=${encodeURIComponent(page.title + ' — ERP Divino')}&body=${message}`}><Mail size={18} /> Enviar e-mail</a>}
          {!brand.whatsapp && !brand.email && <a className="font-semibold text-gold-600" href="/#contato">Consultar canais de contato</a>}
        </div>
      </main>
      <Footer />
    </div>
  )
}
