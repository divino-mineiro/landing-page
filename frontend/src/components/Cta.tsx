import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { setIntent, type Intent } from '../lib/intent'

type Variant = 'dark' | 'gold' | 'outline' | 'outlineLight'

const styles: Record<Variant, string> = {
  dark: 'bg-gold-500 text-white hover:opacity-90',
  gold: 'bg-gold-500 text-white hover:opacity-90',
  outline: 'border border-ink-900/15 bg-white text-ink-900 hover:bg-paper-2',
  outlineLight: 'border border-paper/25 text-paper hover:bg-paper/10',
}

/** Link que leva ao contato já com a intenção marcada, ou, com `href`, a outra página (ex.: /contratar). */
export function Cta({
  intent,
  href,
  variant = 'dark',
  arrow = false,
  className = '',
  onClick,
  children,
}: {
  intent?: Intent
  href?: string
  variant?: Variant
  arrow?: boolean
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  return (
    <a
      href={href ?? '#contato'}
      onClick={() => {
        if (intent && !href) setIntent(intent)
        onClick?.()
      }}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,transform] active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </a>
  )
}
