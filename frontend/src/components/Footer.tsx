import { brand } from '../content'
import { Logo } from './Header'
import { abrirPreferencias } from '../lib/consentimento'

const links = [
  { label: 'Sugestões', href: '/sugestoes' },
  { label: 'Termos de uso', href: '/docs/termos-de-uso.pdf' },
  { label: 'Privacidade', href: '/docs/politica-de-privacidade.pdf' },
]

export function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-paper/10 py-10 text-ink-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
        <Logo light />
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Rodapé">
          {links.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-paper">{n.label}</a>
          ))}
          <button type="button" onClick={abrirPreferencias} className="hover:text-paper">Cookies</button>
        </nav>
        <p className="text-sm">© {new Date().getFullYear()} {brand.name}</p>
      </div>
    </footer>
  )
}
