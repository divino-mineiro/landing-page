// Botão Voltar da /montar-plano: leva para a página do site de onde a pessoa veio.
const CHAVE = 'divino-montar-origem'
const PADRAO = '/contratar?aba=customer'

/** Endereço da página anterior, se for do próprio site. */
function anterior(): string | null {
  try {
    const u = new URL(document.referrer)
    return u.origin === window.location.origin ? u.pathname + u.search : null
  } catch {
    return null
  }
}

/**
 * De onde a pessoa veio. `direto` = é a página anterior do navegador, dá para usar o voltar dele (mantém a rolagem).
 * O /checkout não conta: ele mesmo volta para cá, e a pessoa ficaria indo e vindo entre os dois. Nesse caso vale a
 * origem guardada antes. Quem chega por link de fora vai para a /contratar.
 */
export function origemDoPlano(): { href: string; direto: boolean } {
  const veio = anterior()
  if (veio && !/^\/(checkout|montar-plano)(\/|\?|$)/.test(veio)) {
    try { sessionStorage.setItem(CHAVE, veio) } catch { /* sem armazenamento */ }
    return { href: veio, direto: window.history.length > 1 }
  }
  let guardada: string | null = null
  try { guardada = sessionStorage.getItem(CHAVE) } catch { /* sem armazenamento */ }
  return { href: guardada && /^\/(?!\/)/.test(guardada) ? guardada : PADRAO, direto: false }
}
