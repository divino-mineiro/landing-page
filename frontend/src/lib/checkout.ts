// Pagamento: os botões de contratar levam à página de pagamento própria (/checkout), com cartão ou PIX,
// mensal ou anual. A API do ERP cria a cobrança no Asaas; depois do pagamento o cliente recebe o e-mail para criar a conta.
// Railway: VITE_API_URL muda o endereço da API (padrão https://api.divinoerp.com.br/api).
const API = ((import.meta.env.VITE_API_URL ?? '').trim() || 'https://api.divinoerp.com.br/api').replace(/\/$/, '')

const CODIGO: Record<string, string> = { basico: 'BASICO', profissional: 'PROFISSIONAL', max: 'MAX' }

/** Link de pagamento do plano (Básico, Profissional ou Max). Customer não tem: é montado com a equipe. */
export function linkCheckout(planoId: string): string | null {
  const codigo = CODIGO[planoId]
  return codigo ? `/checkout?plano=${planoId}` : null
}

/** Link de pagamento da assinatura ANUAL (10 mensalidades por 12 meses). Customer não tem. */
export function linkCheckoutAnual(planoId: string): string | null {
  const codigo = CODIGO[planoId]
  return codigo ? `/checkout?plano=${planoId}&ciclo=anual` : null
}

/** Endereço público da API (para o teste grátis do Max, que manda o pedido direto). */
export const apiPublica = () => API
