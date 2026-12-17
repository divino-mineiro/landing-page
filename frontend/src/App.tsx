import { SitePage, isSitePage } from './components/SitePage'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { DirectContact } from './components/DirectContact'
import { CtaBand, Faq, Plans } from './components/Sections'
import { Assistant, BeforeAfter, Comparison, Overview, Showcases } from './components/Showcase'

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (isSitePage(path)) return <SitePage path={path} />
  return (
    <>
      <a href="#contato" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper">
        Ir para o contato
      </a>
      <Header />
      <main>
        <Hero />
        <Overview />
        {/* Faixa de segmentos e números (Segments, Impact) ficam fora por enquanto. */}
        <BeforeAfter />
        <Showcases />
        <Assistant />
        <Comparison />
        <CtaBand />
        <Plans />
        <Faq />
        <DirectContact />
      </main>
      <Footer />
    </>
  )
}
