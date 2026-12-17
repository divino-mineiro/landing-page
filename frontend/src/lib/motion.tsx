import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

/** Liga a classe .is-in quando o elemento entra na tela (uma vez só). */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  // Sem animações: tudo já começa "na tela", no estado final.
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: 0 | 1 | 2 | 3
  as?: ElementType
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Tag ref={ref} className={`reveal ${delay ? `reveal-delay-${delay}` : ''} ${inView ? 'is-in' : ''} ${className}`}>
      {children}
    </Tag>
  )
}

/** Animações desligadas na página toda (a pedido): números, telas e textos aparecem prontos. */
const reduced = () => true

/** Número que conta de 0 até o valor quando aparece na tela. */
export function CountUp({ value, duration = 1400, format = (n: number) => String(n) }: { value: number; duration?: number; format?: (n: number) => string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduced()) {
      setN(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])
  return <span ref={ref} className="tabular-nums">{format(n)}</span>
}

/** Índice que avança sozinho (para telas animadas em loop). */
export function useTicker(length: number, ms: number, active = true) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!active || reduced()) return
    const id = window.setInterval(() => setI((x) => (x + 1) % length), ms)
    return () => window.clearInterval(id)
  }, [length, ms, active])
  return i
}
