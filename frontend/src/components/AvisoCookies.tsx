// Aviso de cookies do site inteiro (institucional e landings de venda).
import { Cookie, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { aoAbrirPreferencias, lerEscolha, salvarEscolha } from '../lib/consentimento'
import { abrirLegal } from '../vendas/TextoLegal'

// Páginas de venda: nenhum link sai delas (nem para a Privacidade do site institucional).
const paginaDeVenda = () => /^\/(pro|profissional)\/?$/.test(window.location.pathname)

function Chave({ ligado, onChange, travado = false, rotulo }: { ligado: boolean; onChange?: (v: boolean) => void; travado?: boolean; rotulo: string }) {
  return (
    <button type="button" role="switch" aria-checked={ligado} aria-label={rotulo} disabled={travado}
      onClick={() => onChange?.(!ligado)}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${ligado ? 'bg-[#ec6a12]' : 'bg-ink-300'} ${travado ? 'opacity-60' : ''}`}>
      <span className={`absolute top-1 size-4 rounded-full bg-white shadow transition-[left] ${ligado ? 'left-5' : 'left-1'}`} />
    </button>
  )
}

const tipos = [
  { id: 'necessarios', titulo: 'Necessários', texto: 'Guardam a sua escolha sobre cookies e fazem o site funcionar. Sempre ligados.' },
  { id: 'analise', titulo: 'Análise', texto: 'Mostram, sem identificar você, quantas pessoas visitam o site e quais páginas usam (Google Analytics).' },
  { id: 'marketing', titulo: 'Marketing', texto: 'Medem os resultados dos nossos anúncios e mostram ofertas do ERP Divino em outros sites e redes (Google Ads, Instagram e Facebook).' },
] as const

export function AvisoCookies() {
  const [aberto, setAberto] = useState(() => lerEscolha() === null)
  const [detalhes, setDetalhes] = useState(false)
  const [analise, setAnalise] = useState(() => lerEscolha()?.analise ?? false)
  const [marketing, setMarketing] = useState(() => lerEscolha()?.marketing ?? false)

  useEffect(() => aoAbrirPreferencias(() => { setAberto(true); setDetalhes(true) }), [])

  if (!aberto) return null
  const fechar = (a: boolean, m: boolean) => { salvarEscolha(a, m); setAnalise(a); setMarketing(m); setAberto(false); setDetalhes(false) }

  const btn = 'min-h-9 rounded-lg px-3.5 text-[13px] font-extrabold'
  return (
    <div role="dialog" aria-label="Cookies" className="fixed bottom-3 left-3 right-3 z-[70] rounded-xl bg-white p-3.5 text-ink-900 shadow-[0_18px_45px_-15px_rgba(14,31,58,.55)] ring-1 ring-[#f3e2d3] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[25rem]">
      <div className="flex items-start gap-2">
        <p className="flex-1 text-[13px] leading-snug text-ink-700">
          <Cookie className="mr-1 inline size-4 -translate-y-px text-[#ec6a12]" />
          Usamos cookies para o site funcionar e, se você permitir, para análise e anúncios.{' '}
          {paginaDeVenda() ? (
            <button type="button" onClick={() => abrirLegal('/privacidade')} className="font-bold text-gold-600 underline underline-offset-2">Saiba mais</button>
          ) : (
            <a href="/docs/politica-de-privacidade.pdf" target="_blank" rel="noopener" className="font-bold text-gold-600 underline underline-offset-2">Saiba mais</a>
          )}
        </p>
        {lerEscolha() && (
          <button type="button" onClick={() => { setAberto(false); setDetalhes(false) }} aria-label="Fechar" className="grid size-7 shrink-0 place-items-center rounded-md text-ink-500 hover:bg-paper-2"><X className="size-4" /></button>
        )}
      </div>

      {detalhes && (
        <ul className="mt-3 space-y-2">
          {tipos.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-3 rounded-lg bg-[#fff6ee] px-3 py-2.5">
              <div>
                <p className="text-[13px] font-extrabold">{t.titulo}</p>
                <p className="text-xs leading-snug text-ink-700">{t.texto}</p>
              </div>
              {t.id === 'necessarios' ? <Chave ligado travado rotulo={t.titulo} />
                : t.id === 'analise' ? <Chave ligado={analise} onChange={setAnalise} rotulo={t.titulo} />
                : <Chave ligado={marketing} onChange={setMarketing} rotulo={t.titulo} />}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-end gap-1.5">
        {detalhes ? (
          <button type="button" onClick={() => fechar(analise, marketing)} className={`${btn} text-ink-900 ring-1 ring-ink-300 hover:bg-paper-2`}>Salvar</button>
        ) : (
          <>
            <button type="button" onClick={() => setDetalhes(true)} className={`${btn} mr-auto px-1 font-bold text-ink-500 hover:text-ink-900`}>Personalizar</button>
            <button type="button" onClick={() => fechar(false, false)} className={`${btn} text-ink-900 ring-1 ring-ink-300 hover:bg-paper-2`}>Recusar</button>
          </>
        )}
        <button type="button" onClick={() => fechar(true, true)} className={`${btn} bg-[#ec6a12] text-white hover:bg-[#d65c0c]`}>Aceitar</button>
      </div>
    </div>
  )
}
