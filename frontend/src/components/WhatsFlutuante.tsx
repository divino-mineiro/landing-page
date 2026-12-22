import { brand } from '../content'

/**
 * Botão flutuante do WhatsApp no canto esquerdo (o assistente fica no direito). Ao passar o mouse aparece o balão "Fale conosco".
 * Fica fora do pagamento e das páginas de venda, que já têm o próprio botão.
 */
const SEM_BOTAO = ['/checkout', '/pro', '/profissional', '/max', '/max/teste', '/basico']

export function WhatsFlutuante() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (!brand.whatsapp || SEM_BOTAO.includes(path)) return null
  const href = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do ERP Divino e quero saber mais.')}`
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Fale conosco pelo WhatsApp"
      className="group fixed bottom-[5.25rem] left-4 z-[65] grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_34px_-10px_rgba(18,140,70,.75)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128c46] sm:bottom-5 sm:left-5 sm:size-16">
      <svg viewBox="0 0 32 32" fill="currentColor" className="size-7 sm:size-8" aria-hidden>
        <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.4Z" />
      </svg>
      <span className="pointer-events-none absolute left-full ml-3 flex items-center whitespace-nowrap rounded-xl bg-white px-3.5 py-2 text-sm font-bold text-ink-900 opacity-0 shadow-[0_12px_30px_-12px_rgba(14,31,58,.5)] ring-1 ring-ink-900/10 transition-[opacity,transform] duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
        <span className="absolute -left-1.5 size-3 rotate-45 bg-white ring-1 ring-ink-900/10 [clip-path:polygon(0_0,0_100%,100%_100%)]" aria-hidden />
        Fale conosco
      </span>
    </a>
  )
}
