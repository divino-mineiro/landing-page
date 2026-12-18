// Assuntos do formulário de contato. Botões pelo site deixam um deles marcado.
export const assuntos = [
  'Quero uma demonstração',
  'Plano Básico',
  'Plano Profissional',
  'Plano Max',
  'Plano Customer (personalizado)',
  'Outro assunto',
] as const
export type Assunto = (typeof assuntos)[number]
export type Intent = 'trial' | 'demo' | Assunto

const EVENT = 'lead-intent'

/** Avisa o formulário qual assunto deixar marcado. */
export function setIntent(intent: Intent) {
  window.dispatchEvent(new CustomEvent<Intent>(EVENT, { detail: intent }))
}

export function onIntent(cb: (i: Intent) => void) {
  const h = (e: Event) => cb((e as CustomEvent<Intent>).detail)
  window.addEventListener(EVENT, h)
  return () => window.removeEventListener(EVENT, h)
}

/** Converte a intenção num assunto do formulário. */
export const assuntoDe = (i: Intent): Assunto => (i === 'trial' || i === 'demo' ? 'Quero uma demonstração' : i)
