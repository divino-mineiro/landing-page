import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { DirectContact } from './components/DirectContact'
import { CtaBand, Faq, Integrations, Modules, Plans, Segments, SocialProof, Steps } from './components/Sections'
import { BeforeAfter, Comparison, Impact, Showcases } from './components/Showcase'

export default function App() {
  return (
    <>
      <a href="#contato" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper">
        Ir para o contato
      </a>
      <Header />
      <main>
        <Hero />
        <Segments />
        <Impact />
        <BeforeAfter />
        <Showcases />
        <CtaBand />
        <Modules />
        <Comparison />
        <Integrations />
        <Steps />
        <SocialProof />
        <Plans />
        <Faq />
        <DirectContact />
      </main>
      <Footer />
    </>
  )
}
