// Consentimento de cookies (LGPD) + Google (Analytics / Ads) em "Consent Mode".
// Nada do Google carrega antes de a pessoa aceitar. Os IDs vêm de VITE_GOOGLE_TAG
// (ex.: "G-XXXXXXX" do Analytics e/ou "AW-XXXXXXX" do Google Ads, separados por vírgula).
// Sem essa variável, o aviso continua aparecendo, mas não carrega nada.

export type Escolha = { analise: boolean; marketing: boolean; em: string }

const CHAVE = 'divino-cookies-v1'
const ABRIR = 'divino:cookies-abrir'
export const googleTags = (import.meta.env.VITE_GOOGLE_TAG ?? '').split(',').map((s) => s.trim()).filter(Boolean)

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

export function lerEscolha(): Escolha | null {
  try {
    const v = localStorage.getItem(CHAVE)
    return v ? (JSON.parse(v) as Escolha) : null
  } catch {
    return null
  }
}

let carregado = false
function carregarGoogle(e: Escolha) {
  if (!googleTags.length) return
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
  }
  window.gtag('consent', 'update', {
    analytics_storage: e.analise ? 'granted' : 'denied',
    ad_storage: e.marketing ? 'granted' : 'denied',
    ad_user_data: e.marketing ? 'granted' : 'denied',
    ad_personalization: e.marketing ? 'granted' : 'denied',
  })
  if (carregado || (!e.analise && !e.marketing)) return
  carregado = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleTags[0])}`
  document.head.appendChild(s)
  window.gtag('js', new Date())
  for (const id of googleTags) window.gtag('config', id)
}

export function salvarEscolha(analise: boolean, marketing: boolean) {
  const e: Escolha = { analise, marketing, em: new Date().toISOString() }
  try { localStorage.setItem(CHAVE, JSON.stringify(e)) } catch { /* navegador sem storage: vale só nesta visita */ }
  carregarGoogle(e)
  return e
}

/** Chamado uma vez ao abrir o site: aplica a escolha já salva. */
export function iniciarConsentimento() {
  const e = lerEscolha()
  if (e) carregarGoogle(e)
}

/** Evento para o Google (só vai se a pessoa aceitou e há tag configurada). */
export function evento(nome: string, dados: Record<string, unknown> = {}) {
  window.gtag?.('event', nome, dados)
}

export function abrirPreferencias() { window.dispatchEvent(new Event(ABRIR)) }
export function aoAbrirPreferencias(f: () => void) {
  window.addEventListener(ABRIR, f)
  return () => window.removeEventListener(ABRIR, f)
}
