import { CreditCard, FileText, Scale, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { empresa, enderecoCompleto } from '../lib/empresa'

/**
 * Janela "Políticas jurídicas" (como no checkout do Mimo): quem vende, os nossos termos e privacidade
 * e quem processa o pagamento. Abre em qualquer página com abrirJuridico(); o <PoliticasJuridicas />
 * fica montado uma vez no App.
 */
const EVENTO = 'divino:abrir-juridico'
export const abrirJuridico = () => window.dispatchEvent(new Event(EVENTO))

const link = 'font-semibold text-ink-900 underline decoration-ink-300 underline-offset-2 hover:decoration-[#ec6a12]'

export function PoliticasJuridicas() {
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const abrir = () => setAberto(true)
    window.addEventListener(EVENTO, abrir)
    return () => window.removeEventListener(EVENTO, abrir)
  }, [])
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('keydown', esc)
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = antes }
  }, [aberto])
  if (!aberto) return null
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-[#0e1f3a]/60 p-4 backdrop-blur-[2px]" onClick={() => setAberto(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="juridico-titulo" onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white text-ink-800 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#eceff3] px-6 py-5">
          <h2 id="juridico-titulo" className="text-lg font-bold text-ink-900">Políticas jurídicas do ERP Divino</h2>
          <button type="button" onClick={() => setAberto(false)} aria-label="Fechar" className="grid size-9 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-[#f3f5f8] hover:text-ink-900"><X className="size-5" /></button>
        </div>
        <div className="max-h-[65vh] space-y-6 overflow-y-auto px-6 py-6 text-[15px] leading-relaxed">
          <section className="flex gap-3.5">
            <FileText className="mt-0.5 size-5 shrink-0 text-ink-900" />
            <div>
              <h3 className="font-bold text-ink-900">Termos e privacidade</h3>
              <p className="mt-1 text-ink-700">
                Consulte os <a href="/docs/termos-de-uso.pdf" target="_blank" rel="noopener" className={link}>Termos de uso</a> e a{' '}
                <a href="/docs/politica-de-privacidade.pdf" target="_blank" rel="noopener" className={link}>Política de privacidade</a> do ERP Divino.
              </p>
            </div>
          </section>
          <section className="flex gap-3.5">
            <CreditCard className="mt-0.5 size-5 shrink-0 text-ink-900" />
            <div>
              <h3 className="font-bold text-ink-900">Termos de pagamento</h3>
              <p className="mt-1 text-ink-700">
                Os pagamentos são processados com segurança pelo Asaas Gestão Financeira Instituição de Pagamento S.A. Os dados do cartão vão direto
                para o Asaas e não ficam guardados com a gente. Os termos e a política de privacidade do Asaas estão em{' '}
                <a href="https://www.asaas.com" target="_blank" rel="noopener noreferrer" className={link}>asaas.com</a>.
              </p>
            </div>
          </section>
          <section className="flex gap-3.5">
            <Scale className="mt-0.5 size-5 shrink-0 text-ink-900" />
            <div>
              <h3 className="font-bold text-ink-900">Quem vende</h3>
              <p className="mt-1 text-ink-700">
                {empresa.razaoSocial}, CNPJ {empresa.cnpj}, {enderecoCompleto}. Atendimento: <a href={`mailto:${empresa.email}`} className={link}>{empresa.email}</a>{' '}
                e WhatsApp {empresa.telefone}. Financeiro: <a href={`mailto:${empresa.financeiro}`} className={link}>{empresa.financeiro}</a>.
              </p>
            </div>
          </section>
        </div>
        <p className="border-t border-[#eceff3] bg-[#fafbfc] px-6 py-4 text-center text-xs leading-relaxed text-ink-500">
          Estes termos se somam aos seus direitos garantidos pelo Código de Defesa do Consumidor e pelas demais leis em vigor.
        </p>
      </div>
    </div>
  )
}
