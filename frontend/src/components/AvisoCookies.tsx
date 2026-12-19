// Aviso de cookies do site inteiro (institucional e landings de venda).
import { Cookie, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { aoAbrirPreferencias, lerEscolha, salvarEscolha } from '../lib/consentimento'

function Chave({ ligado, onChange, travado = false, rotulo }: { ligado: boolean; onChange?: (v: boolean) => void; travado?: boolean; rotulo: string }) {
  return (
    <button type="button" role="switch" aria-checked={ligado} aria-label={rotulo} disabled={travado}
      onClick={() => onChange?.(!ligado)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${ligado ? 'bg-[#ec6a12]' : 'bg-ink-300'} ${travado ? 'opacity-60' : ''}`}>
      <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-[left] ${ligado ? 'left-6' : 'left-1'}`} />
    </button>
  )
}

const tipos = [
  { id: 'necessarios', titulo: 'Necessários', texto: 'Guardam a sua escolha sobre cookies e fazem o site funcionar. Sempre ligados.' },
  { id: 'analise', titulo: 'Análise', texto: 'Mostram, sem identificar você, quantas pessoas visitam o site e quais páginas usam (Google Analytics).' },
  { id: 'marketing', titulo: 'Marketing', texto: 'Medem os resultados dos nossos anúncios e mostram ofertas do ERP Divino em outros sites (Google Ads).' },
] as const

export function AvisoCookies() {
  const [aberto, setAberto] = useState(() => lerEscolha() === null)
  const [detalhes, setDetalhes] = useState(false)
  const [analise, setAnalise] = useState(() => lerEscolha()?.analise ?? false)
  const [marketing, setMarketing] = useState(() => lerEscolha()?.marketing ?? false)

  useEffect(() => aoAbrirPreferencias(() => { setAberto(true); setDetalhes(true) }), [])

  if (!aberto) return null
  const fechar = (a: boolean, m: boolean) => { salvarEscolha(a, m); setAnalise(a); setMarketing(m); setAberto(false); setDetalhes(false) }

  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-2xl bg-white p-5 text-ink-900 shadow-[0_24px_60px_-15px_rgba(14,31,58,.55)] ring-1 ring-[#f3e2d3] sm:inset-x-5 sm:bottom-5 sm:p-6">
      <div className="flex items-start gap-4">
        <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-[#ec6a12] text-white sm:grid"><Cookie className="size-6" /></span>
        <div className="min-w-0 flex-1">
          <p className="lp-h text-lg">Cookies neste site</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-700">
            Usamos cookies necessários para o site funcionar e, se você permitir, cookies de análise e de marketing para melhorar o site e os nossos anúncios.{' '}
            <a href="/privacidade" className="font-bold text-gold-600 underline underline-offset-2">Saiba mais</a>
          </p>
        </div>
        {lerEscolha() && (
          <button type="button" onClick={() => { setAberto(false); setDetalhes(false) }} aria-label="Fechar" className="grid size-8 shrink-0 place-items-center rounded-lg text-ink-500 hover:bg-paper-2"><X className="size-4" /></button>
        )}
      </div>

      {detalhes && (
        <ul className="mt-5 space-y-3">
          {tipos.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-4 rounded-xl bg-[#fff6ee] p-4">
              <div>
                <p className="text-sm font-extrabold">{t.titulo}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-ink-700">{t.texto}</p>
              </div>
              {t.id === 'necessarios' ? <Chave ligado travado rotulo={t.titulo} />
                : t.id === 'analise' ? <Chave ligado={analise} onChange={setAnalise} rotulo={t.titulo} />
                : <Chave ligado={marketing} onChange={setMarketing} rotulo={t.titulo} />}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {detalhes ? (
          <button type="button" onClick={() => fechar(analise, marketing)} className="min-h-11 rounded-xl px-5 text-sm font-extrabold text-ink-900 ring-1 ring-ink-300 hover:bg-paper-2">Salvar escolhas</button>
        ) : (
          <>
            <button type="button" onClick={() => setDetalhes(true)} className="min-h-11 rounded-xl px-5 text-sm font-bold text-ink-700 hover:bg-paper-2">Personalizar</button>
            <button type="button" onClick={() => fechar(false, false)} className="min-h-11 rounded-xl px-5 text-sm font-extrabold text-ink-900 ring-1 ring-ink-300 hover:bg-paper-2">Só os necessários</button>
          </>
        )}
        <button type="button" onClick={() => fechar(true, true)} className="min-h-11 rounded-xl bg-[#ec6a12] px-6 text-sm font-extrabold text-white hover:bg-[#d65c0c]">Aceitar todos</button>
      </div>
    </div>
  )
}
