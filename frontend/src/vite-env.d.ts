/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_WHATSAPP?: string
  readonly VITE_CONTACT_EMAIL?: string
  /** Link de pagamento do gateway para a oferta da página /pro. Vazio = botões vão para o formulário. */
  readonly VITE_CHECKOUT_PRO_URL?: string
  readonly VITE_API_URL?: string
  /** IDs do Google (Analytics G-… e/ou Ads AW-…), separados por vírgula. Só carregam com consentimento. */
  readonly VITE_GOOGLE_TAG?: string
  readonly VITE_META_PIXEL?: string
}
