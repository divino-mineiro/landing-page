// Consentimento de cookies (LGPD) + Google (Analytics / Ads) em "Consent Mode".
// Nada do Google carrega antes de a pessoa aceitar. Os IDs vêm de VITE_GOOGLE_TAG
// (ex.: "G-XXXXXXX" do Analytics e/ou "AW-XXXXXXX" do Google Ads, separados por vírgula).
// Sem essa variável, o aviso continua aparecendo, mas não carrega nada.
// Pixel da Meta (VITE_META_PIXEL, conjunto de dados "Divino ERP - Site"): só carrega com o aceite de "marketing".

export type Escolha = { analise: boolean; marketing: boolean; em: string }

const CHAVE = 'divino-cookies-v1'
const ABRIR = 'divino:cookies-abrir'
export const googleTags = (import.meta.env.VITE_GOOGLE_TAG ?? '').split(',').map((s) => s.trim()).filter(Boolean)

export const metaPixel = (import.meta.env.VITE_META_PIXEL ?? '').trim()

type Gtag = (...args: unknown[]) => void
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown }
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag; fbq?: Fbq; _fbq?: Fbq }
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

let metaCarregado = false
function carregarMeta(e: Escolha) {
  if (!metaPixel || !e.marketing) {
    window.fbq?.('consent', 'revoke')
    return
  }
  if (metaCarregado) { window.fbq?.('consent', 'grant'); return }
  metaCarregado = true
  // Trecho oficial da Meta (fbevents.js), reescrito sem o script inline (a CSP do site não aceita inline).
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue!.push(args)
  }
  fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = []
  window.fbq = fbq; window._fbq = fbq
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  fbq('consent', 'grant')
  fbq('init', metaPixel)
  fbq('track', 'PageView')
}

/** Nome do evento do Google -> evento padrão da Meta. */
const META: Record<string, string> = {
  begin_checkout: 'InitiateCheckout',
  purchase: 'Purchase',
  generate_lead: 'Lead',
  sign_up: 'StartTrial',
}

export function salvarEscolha(analise: boolean, marketing: boolean) {
  const e: Escolha = { analise, marketing, em: new Date().toISOString() }
  try { localStorage.setItem(CHAVE, JSON.stringify(e)) } catch { /* navegador sem storage: vale só nesta visita */ }
  carregarGoogle(e)
  carregarMeta(e)
  return e
}

/** Chamado uma vez ao abrir o site: aplica a escolha já salva. */
export function iniciarConsentimento() {
  const e = lerEscolha()
  if (e) { carregarGoogle(e); carregarMeta(e) }
}

/** Evento para o Google e para a Meta (só vai se a pessoa aceitou e há tag/pixel configurado). */
export function evento(nome: string, dados: Record<string, unknown> = {}) {
  window.gtag?.('event', nome, dados)
  const meta = META[nome]
  if (meta && window.fbq) {
    const d: Record<string, unknown> = {}
    if (typeof dados.value === 'number' && !Number.isNaN(dados.value)) d.value = dados.value
    if (dados.currency) d.currency = dados.currency
    const itens = dados.items as { item_id?: string }[] | undefined
    if (itens?.length) { d.content_ids = itens.map((i) => i.item_id).filter(Boolean); d.content_type = 'product' }
    window.fbq('track', meta, d)
  }
}

export function abrirPreferencias() { window.dispatchEvent(new Event(ABRIR)) }
export function aoAbrirPreferencias(f: () => void) {
  window.addEventListener(ABRIR, f)
  return () => window.removeEventListener(ABRIR, f)
}
