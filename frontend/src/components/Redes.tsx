import type { ReactNode } from 'react'
import { redes } from '../lib/empresa'

/** Ícones desenhados aqui (o lucide não traz mais ícones de marcas). */
const icones: Record<(typeof redes)[number]['nome'], ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-[18px]" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]" aria-hidden>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]" aria-hidden>
      <path d="M6.5 8.5h-3V20h3V8.5ZM5 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.5 13.4c0-3-1.6-5.1-4.4-5.1-1.4 0-2.4.7-2.9 1.5V8.5h-3V20h3v-6.1c0-1.5.6-2.6 2-2.6s1.9 1 1.9 2.6V20h3.4v-6.6Z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]" aria-hidden>
      <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  ),
}

export function Redes({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex gap-2.5 ${className}`} aria-label="Redes sociais do ERP Divino">
      {redes.map((r) => (
        <li key={r.nome}>
          <a href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`${r.nome} do ERP Divino`} title={r.nome}
            className="grid size-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-[#ec6a12] hover:bg-[#ec6a12] hover:text-white">
            {icones[r.nome]}
          </a>
        </li>
      ))}
    </ul>
  )
}
