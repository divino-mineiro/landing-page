import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { clientLogos, testimonials } from '../content'

type Depoimento = (typeof testimonials)[number]

/**
 * Prova social: faixa de logos rolando sem parar e carrossel de comentários com avaliação.
 * Mostra só o que estiver em content.ts (depoimentos reais, autorizados). Sem depoimentos, fica só a faixa de logos.
 * `exemplo` existe apenas para a prévia de layout e nunca é usado na página publicada.
 */
export function ProvaSocial({ exemplo }: { exemplo?: Depoimento[] }) {
  const lista = exemplo ?? testimonials
  if (!clientLogos.length && !lista.length) return null
  return (
    <section id="clientes" className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-sm font-bold text-gold-500">Quem usa</p>
        <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">Empresas que já confiam no ERP Divino</h2>
      </div>
      {clientLogos.length > 0 && <FaixaLogos />}
      {lista.length > 0 && <Carrossel itens={lista} />}
    </section>
  )
}

function FaixaLogos() {
  // Repete a lista para a faixa rodar sem buraco; a segunda metade é só visual (aria-hidden).
  const repetidas = Array.from({ length: Math.max(2, Math.ceil(8 / clientLogos.length)) }, () => clientLogos).flat()
  return (
    <div className="lp-marquee relative mt-12" aria-label="Marcas que usam o ERP Divino">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white sm:w-32" />
      <div className="lp-marquee-trilho flex w-max gap-6 sm:gap-10">
        {[0, 1].map((metade) => (
          <ul key={metade} className="flex shrink-0 gap-6 sm:gap-10" aria-hidden={metade === 1 || undefined}>
            {repetidas.map((c, i) => (
              <li key={`${metade}-${i}`} className="flex w-28 shrink-0 flex-col items-center gap-2 sm:w-44 sm:gap-3">
                <span className="grid size-20 place-items-center overflow-hidden rounded-full bg-white shadow-[0_14px_30px_-16px_rgba(14,31,58,.45)] ring-1 ring-[#f1e6db] sm:size-28">
                  <img src={c.logo} alt={metade === 0 && i < clientLogos.length ? c.name : ''} loading="lazy" className="size-full object-cover" />
                </span>
                <span className="text-xs font-bold text-ink-800 sm:text-sm">{c.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function Estrelas({ nota = 5 }: { nota?: number }) {
  const n = Math.max(0, Math.min(5, Math.round(nota)))
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Avaliação: ${n} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-4 ${i < n ? 'fill-gold-400 text-gold-400' : 'text-ink-300/50'}`} />
      ))}
    </span>
  )
}

function Carrossel({ itens }: { itens: Depoimento[] }) {
  const trilho = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  // Toque/arrasto no celular: pausa só por 8 s e volta a rodar sozinho.
  const ultimoToque = useRef(0)
  const ir = useCallback((i: number) => {
    const el = trilho.current
    if (!el) return
    const alvo = (i + itens.length) % itens.length
    const card = el.children[alvo] as HTMLElement | undefined
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
    setAtual(alvo)
  }, [itens.length])
  // Avança sozinho a cada 6 s (também no celular); para com o mouse em cima ou com o foco dentro.
  useEffect(() => {
    if (pausado || itens.length < 2) return
    const t = window.setInterval(() => { if (Date.now() - ultimoToque.current > 8000) ir(atual + 1) }, 6000)
    return () => window.clearInterval(t)
  }, [atual, pausado, ir, itens.length])
  // Arrastar com o dedo: atualiza o ponto ativo pelo card mais próximo.
  const aoRolar = () => {
    const el = trilho.current
    if (!el) return
    const cards = Array.from(el.children) as HTMLElement[]
    const meio = el.scrollLeft + el.clientWidth / 2
    let melhor = 0
    cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - el.offsetLeft + c.clientWidth / 2 - meio) < Math.abs(cards[melhor].offsetLeft - el.offsetLeft + cards[melhor].clientWidth / 2 - meio)) melhor = i })
    if (melhor !== atual) setAtual(melhor)
  }
  return (
    <div className="mx-auto mt-14 max-w-6xl px-5"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPausado(true) }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setPausado(false) }}
      onTouchStart={() => { ultimoToque.current = Date.now() }}
      role="region" aria-roledescription="carrossel" aria-label="Comentários e avaliações de clientes">
      <div ref={trilho} onScroll={aoRolar} className="lp-carrossel -mx-5 -my-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto scroll-smooth px-5 py-8">
        {itens.map((d, i) => (
          <figure key={i} aria-roledescription="slide" aria-label={`${i + 1} de ${itens.length}`}
            className="relative flex w-[85%] shrink-0 snap-center flex-col rounded-3xl bg-[#fff8f2] p-7 shadow-[0_25px_55px_-30px_rgba(14,31,58,.45)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
            <Quote className="absolute right-6 top-6 size-10 text-gold-500/15" aria-hidden />
            <Estrelas nota={d.rating} />
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-800">“{d.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              {d.logo && <img src={d.logo} alt="" className="size-12 shrink-0 rounded-full object-cover ring-2 ring-white" />}
              <span>
                <b className="block text-ink-900">{d.name}</b>
                <span className="text-sm text-ink-500">{[d.role, d.company, d.city].filter(Boolean).join(' · ')}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      {itens.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => ir(atual - 1)} aria-label="Comentário anterior" className="grid size-11 place-items-center rounded-full border-2 border-gold-500 text-gold-600 transition-colors hover:bg-orange-50"><ChevronLeft className="size-5" /></button>
          <div className="flex gap-2">
            {itens.map((_, i) => (
              <button key={i} type="button" onClick={() => ir(i)} aria-label={`Ir para o comentário ${i + 1}`} aria-current={i === atual || undefined}
                className={`h-2.5 rounded-full transition-all ${i === atual ? 'w-7 bg-gold-500' : 'w-2.5 bg-ink-300/60 hover:bg-ink-300'}`} />
            ))}
          </div>
          <button type="button" onClick={() => ir(atual + 1)} aria-label="Próximo comentário" className="grid size-11 place-items-center rounded-full border-2 border-gold-500 text-gold-600 transition-colors hover:bg-orange-50"><ChevronRight className="size-5" /></button>
        </div>
      )}
    </div>
  )
}
