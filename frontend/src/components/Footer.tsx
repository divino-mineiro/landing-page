import { Mail, MessageCircle, Wallet } from 'lucide-react'
import { Logo } from './Header'
import { Redes } from './Redes'
import { LinhaLegal } from './LinhaLegal'
import { abrirPreferencias } from '../lib/consentimento'
import { empresa } from '../lib/empresa'
import { abrirJuridico } from './PoliticasJuridicas'

const colunas = [
  {
    titulo: 'ERP Divino',
    links: [
      { label: 'Planos', href: '/#planos' },
      { label: 'Monte seu plano', href: '/montar-plano' },
      { label: 'Demonstração', href: '/demonstracao' },
      { label: 'Contratar', href: '/contratar' },
    ],
  },
  {
    titulo: 'Ajuda',
    links: [
      { label: 'Dúvidas frequentes', href: '/#duvidas' },
      { label: 'Fale com a gente', href: '/#contato' },
      { label: 'Sugestões', href: '/sugestoes' },
    ],
  },
]

const linkClasse = 'transition-colors hover:text-paper'

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink-950 pt-14 pb-8 text-sm text-ink-300">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs leading-relaxed">O gerente que nunca tira folga: equipe, compras, ponto e financeiro num lugar só.</p>
          <Redes className="mt-5" />
        </div>

        {colunas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <p className="font-bold text-paper">{c.titulo}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => <li key={l.href}><a href={l.href} className={linkClasse}>{l.label}</a></li>)}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1">
          <p className="font-bold text-paper">Atendimento</p>
          <ul className="mt-4 space-y-2.5">
            <li><a href={empresa.whatsapp} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClasse}`}><MessageCircle className="size-4 text-[#ec6a12]" /> WhatsApp {empresa.telefone}</a></li>
            <li><a href={`mailto:${empresa.email}`} className={`inline-flex items-center gap-2 ${linkClasse}`}><Mail className="size-4 text-[#ec6a12]" /> {empresa.email}</a></li>
            <li><a href={`mailto:${empresa.financeiro}`} className={`inline-flex items-center gap-2 ${linkClasse}`}><Wallet className="size-4 text-[#ec6a12]" /> Financeiro: {empresa.financeiro}</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-4 border-t border-paper/10 px-5 pt-6 md:flex-row md:items-end md:justify-between">
        <LinhaLegal />
        <nav className="flex shrink-0 flex-wrap gap-x-5 gap-y-2 text-xs" aria-label="Documentos">
          <a href="/docs/termos-de-uso.pdf" target="_blank" rel="noopener" className={linkClasse}>Termos de uso</a>
          <a href="/docs/politica-de-privacidade.pdf" target="_blank" rel="noopener" className={linkClasse}>Privacidade</a>
          <button type="button" onClick={abrirJuridico} className={linkClasse}>Jurídico</button>
          <button type="button" onClick={abrirPreferencias} className={linkClasse}>Cookies</button>
        </nav>
      </div>
    </footer>
  )
}
