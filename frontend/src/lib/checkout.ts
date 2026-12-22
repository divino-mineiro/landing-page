// Pagamento: cada plano tem um link que leva direto à página de pagamento do Asaas.
// A API do ERP cria (e reaproveita) esse link; depois do pagamento o cliente recebe o e-mail para criar a conta.
// Railway: VITE_API_URL muda o endereço da API (padrão https://api.divinoerp.com.br/api).
const API = ((import.meta.env.VITE_API_URL ?? '').trim() || 'https://api.divinoerp.com.br/api').replace(/\/$/, '')

const CODIGO: Record<string, string> = { basico: 'BASICO', profissional: 'PROFISSIONAL', max: 'MAX' }

/** Link de pagamento do plano (Básico, Profissional ou Max). Customer não tem: é montado com a equipe. */
export function linkCheckout(planoId: string): string | null {
  const codigo = CODIGO[planoId]
  return codigo ? `${API}/publico/contratar/${codigo}` : null
}

/** Link de pagamento da assinatura ANUAL (10 mensalidades por 12 meses). Customer não tem. */
export function linkCheckoutAnual(planoId: string): string | null {
  const codigo = CODIGO[planoId]
  return codigo ? `${API}/publico/contratar/${codigo}?ciclo=anual` : null
}

/** Endereço público da API (para o teste grátis do Max, que manda o pedido direto). */
export const apiPublica = () => API
