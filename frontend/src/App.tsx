import { SitePage, isSitePage } from './components/SitePage'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Landing } from './components/Landing'
import { Demonstracao } from './components/Demonstracao'

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (isSitePage(path)) return <SitePage path={path} />
  if (path === '/demonstracao') return <Demonstracao />
  return (
    <>
      <a href="#contato" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper">
        Ir para o contato
      </a>
      <Header />
      <main>
        <Landing />
      </main>
      <Footer />
    </>
  )
}
