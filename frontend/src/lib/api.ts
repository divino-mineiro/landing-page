export type LeadPayload = {
  name: string
  email: string
  phone: string
  company: string
  companySize: string
  segment: string
  currentSystem: string
  monthlyRevenue: string
  intent: 'trial' | 'demo'
  message: string
  website: string // honeypot: precisa ficar vazio
  turnstileToken: string | null
}

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export class ApiError extends Error {
  fields: Record<string, string>
  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

export async function submitLead(payload: LeadPayload): Promise<void> {
  // Modo prévia (artefato): não há API, simula o envio
  if (import.meta.env.VITE_PREVIEW) {
    await new Promise((r) => setTimeout(r, 700))
    return
  }
  let res: Response
  try {
    res = await fetch(`${API_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new ApiError('Não conseguimos conectar. Verifique sua internet e tente de novo.')
  }
  if (res.ok) return

  const body = await res.json().catch(() => null)
  if (res.status === 429) throw new ApiError('Muitas tentativas. Aguarde um minuto e tente de novo.')
  throw new ApiError(body?.message ?? 'Algo deu errado ao enviar. Tente de novo.', body?.fields ?? {})
}
