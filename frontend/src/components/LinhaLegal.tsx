import { empresa, enderecoCompleto } from '../lib/empresa'
import { brand } from '../content'

/** Identificação de quem vende (Decreto nº 7.962/2013), no pé de todas as páginas. */
export function LinhaLegal({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-ink-300/75 ${className}`}>
      © {new Date().getFullYear()} {brand.name} · {empresa.razaoSocial} · <span className="whitespace-nowrap">CNPJ {empresa.cnpj}</span>
      <br className="hidden sm:block" />
      <span className="sm:hidden"> · </span>{enderecoCompleto}
    </p>
  )
}
