import { TesteMax } from './vendas/TesteMax'
import { SugestoesPagina } from './components/SugestoesPagina'
import { PopupParado } from './components/PopupParado'
import { SitePage, isSitePage } from './components/SitePage'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Landing } from './components/Landing'
import { Demonstracao } from './components/Demonstracao'
import { VendaPro } from './vendas/VendaPro'
import { VendaMax } from './vendas/VendaMax'
import { VendaBasico } from './vendas/VendaBasico'
import { Contratar } from './components/Contratar'
import { MontarPlano } from './components/MontarPlano'
import { Checkout } from './components/Checkout'
import { PaginaSegmento } from './components/PaginaSegmento'
import { negocioPorCaminho } from './lib/segmentos'
import { AvisoCookies } from './components/AvisoCookies'
import { Chatbot } from './components/Chatbot'
import { useEffect } from 'react'

export default function App() {
  // Link de outra página com #ancora (ex.: /?assunto=customer#contato): desce até a seção depois que ela aparece.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])
  return (
    <>
      <Pagina />
      <AvisoCookies />
    </>
  )
}

function Pagina() {
  const path = window.location.pathname.replace(/\/$/, '')
  // Termos e Privacidade valem pelos PDFs oficiais (com a Zinid e o CNPJ): os endereços antigos levam direto a eles.
  const docLegal: Record<string, string> = { '/termos-de-uso': '/docs/termos-de-uso.pdf', '/privacidade': '/docs/politica-de-privacidade.pdf' }
  if (docLegal[path]) { window.location.replace(docLegal[path]); return null }
  if (path === '/sugestoes') return <SugestoesPagina />
  // Uma página por negócio do menu "Para quem é" (restaurantes, delivery, academias...).
  const negocio = negocioPorCaminho(path)
  if (negocio) return <PaginaSegmento negocio={negocio} />
  if (isSitePage(path)) return <SitePage path={path} />
  if (path === '/demonstracao') return <Demonstracao />
  // Botões "Contratar" sem plano: escolha do plano, cada um direto ao pagamento do Asaas.
  if (path === '/contratar') return <Contratar />
  // Customer: o cliente marca e desmarca as funções do plano dele.
  if (path === '/montar-plano') return <MontarPlano />
  // Página de pagamento própria (cartão ou PIX, mensal ou anual).
  if (path === '/checkout') return <Checkout />
  // Landings de venda: página fechada, sem o menu do site institucional.
  if (path === '/pro' || path === '/profissional') return <VendaPro />
  if (path === '/max/teste') return <TesteMax />
  if (path === '/max') return <VendaMax />
  if (path === '/basico') return <VendaBasico />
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
      <Chatbot />
      <PopupParado />
    </>
  )
}
