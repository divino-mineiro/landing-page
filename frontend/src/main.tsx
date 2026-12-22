import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PoliticasJuridicas } from './components/PoliticasJuridicas'
import { iniciarConsentimento } from './lib/consentimento'

iniciarConsentimento()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <PoliticasJuridicas />
  </StrictMode>,
)
