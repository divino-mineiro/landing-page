export type Intent = 'trial' | 'demo'

const EVENT = 'lead-intent'

/** Avisa o formulário qual opção deixar marcada (teste grátis ou demonstração). */
export function setIntent(intent: Intent) {
  window.dispatchEvent(new CustomEvent<Intent>(EVENT, { detail: intent }))
}

export function onIntent(cb: (i: Intent) => void) {
  const h = (e: Event) => cb((e as CustomEvent<Intent>).detail)
  window.addEventListener(EVENT, h)
  return () => window.removeEventListener(EVENT, h)
}
