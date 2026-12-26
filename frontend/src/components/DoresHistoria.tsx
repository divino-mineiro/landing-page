import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Dores reais de quem toca uma operação, cada uma com o que o sistema faz hoje (conferido no código do ERP).
 * E a história de como o ERP Divino nasceu no Divino Mineiro, contada pelo que o Tiago passou.
 */
const dores: { imagem: string; dor: string; resposta: string }[] = [
  { imagem: '/dores/01-mural.webp', dor: 'O recado importante se perde no grupo do WhatsApp', resposta: 'No Mural, o aviso vai para toda a equipe ou só para quem precisa, e fica guardado no sistema.' },
  { imagem: '/dores/02-visao-geral.webp', dor: 'O controle mora numa planilha que só uma pessoa entende', resposta: 'Tudo num lugar só, no celular, no tablet e no computador, e cada pessoa vê só o que pode.' },
  { imagem: '/dores/03-ponto.webp', dor: 'Ponto no caderno e discussão no fim do mês', resposta: 'Ponto pelo rosto no tablet da entrada, com apuração, escala e banco de horas.' },
  { imagem: '/dores/04-tarefas.webp', dor: 'A limpeza "foi feita", mas ninguém viu', resposta: 'A tarefa só conclui com foto, e o gestor aprova ou devolve para refazer.' },
  { imagem: '/dores/05-agenda.webp', dor: 'A mesma rotina esquecida toda semana', resposta: 'A agenda cria as tarefas que se repetem sozinha, nos dias que você escolher.' },
  { imagem: '/dores/06-cmv.webp', dor: 'O fornecedor aumenta o preço e ninguém percebe', resposta: 'A foto da nota mostra na hora o que subiu e o que baixou desde a última compra.' },
  { imagem: '/dores/07-compras.webp', dor: 'Compra feita sem ninguém autorizar', resposta: 'A solicitação de compra começa aguardando a aprovação do gestor.' },
  { imagem: '/dores/08-boletos.webp', dor: 'O boleto vence esquecido na gaveta', resposta: 'O boleto é lido por foto, e o sino do sistema avisa quando um deles vence.' },
  { imagem: '/dores/09-gestao.webp', dor: 'Nada anda se o dono não estiver na loja', resposta: 'A visão geral mostra pagamentos, compras e tarefas no celular, de onde você estiver.' },
]

const N = dores.length
const GAP = 20
const INTERVALO = 3500

/**
 * Carrossel das dores: anda sozinho da direita para a esquerda (o da direita vem para o centro), com setas nas laterais
 * e arrasto no celular. No celular o do centro é maior e os vizinhos aparecem só na beirada, menores.
 * Em telas largas onde cabem as 9, fica parado mostrando todas.
 */
export function Dores() {
  const caixa = useRef<HTMLDivElement>(null)
  const [largura, setLargura] = useState(0)
  const [pos, setPos] = useState(2 * N) // posição na lista com 5 cópias (começa na do meio)
  const [animar, setAnimar] = useState(true)
  const [pausado, setPausado] = useState(false)
  const toque = useRef<number | null>(null)
  const reduzido = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const medir = () => setLargura(el.clientWidth)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const celular = largura > 0 && largura < 640
  const cartao = celular ? Math.round(largura * 0.74) : largura < 1024 ? 280 : 300
  const fixo = largura > 0 && N * cartao + (N - 1) * GAP + 48 <= largura
  const passo = cartao + GAP
  /** Quantos cartões inteiros cabem de cada lado do central; o último de cada lado já fica menor (mínimo 1). */
  const laterais = Math.max(1, Math.floor((largura / 2 - cartao / 2) / passo))

  const ir = useCallback((d: number) => { setAnimar(true); setPos((p) => p + d) }, [])

  useEffect(() => {
    if (fixo || pausado || reduzido || !largura) return
    const t = window.setInterval(() => { if (document.visibilityState === 'visible') ir(1) }, INTERVALO)
    return () => window.clearInterval(t)
  }, [fixo, pausado, reduzido, largura, ir])

  // Volta para a cópia do meio sem animação, depois que o movimento termina: o giro parece infinito.
  // Por tempo (e não pelo fim da transição, que o navegador pode não avisar com a aba em segundo plano),
  // assim os cartões nunca saem da tela.
  useEffect(() => {
    if (pos >= 2 * N && pos < 3 * N) return
    const t = window.setTimeout(() => { setAnimar(false); setPos((p) => (((p - 2 * N) % N) + N) % N + 2 * N) }, 700)
    return () => window.clearTimeout(t)
  }, [pos])
  useEffect(() => {
    if (animar) return
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimar(true)))
    return () => cancelAnimationFrame(r)
  }, [animar])

  const itens = fixo ? dores : [...dores, ...dores, ...dores, ...dores, ...dores]
  const desloc = largura / 2 - (pos * passo + cartao / 2)
  const atual = ((pos % N) + N) % N

  return (
    <section id="dores" className="overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-sm font-bold text-gold-500">Isso acontece na sua empresa?</p>
        <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">O dia a dia que cansa, e o que muda com o ERP Divino</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-700">Problemas que a gente viveu no balcão e na cozinha. Cada um tem uma tela no sistema para resolver.</p>
      </div>

      <div
        ref={caixa}
        className="relative mt-10"
        role="region" aria-roledescription="carrossel" aria-label="Dores do dia a dia e como o ERP Divino resolve"
        onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}
        onFocus={() => setPausado(true)} onBlur={() => setPausado(false)}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX; setPausado(true) }}
        onTouchEnd={(e) => {
          const ini = toque.current; toque.current = null
          const dx = ini === null ? 0 : e.changedTouches[0].clientX - ini
          if (!fixo && Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1)
          window.setTimeout(() => setPausado(false), 4000)
        }}
      >
        {fixo ? (
          <ul className="flex justify-center" style={{ gap: GAP }}>
            {itens.map((d) => (
              <li key={d.imagem} style={{ width: cartao }} className="shrink-0"><Cartao d={d} /></li>
            ))}
          </ul>
        ) : (
          <>
            <ul
              className="flex"
              style={{ gap: GAP, transform: `translate3d(${desloc}px,0,0)`, transition: animar && largura ? 'transform .65s cubic-bezier(.22,.8,.25,1)' : 'none' }}
            >
              {itens.map((d, i) => {
                // Os das pontas (o último de cada lado e os cortados pela borda): menores e mais atrás, puxados para o centro.
                const cortado = Math.abs(i - pos) >= laterais
                return (
                  <li key={i} style={{ width: cartao }} aria-hidden={cortado ? true : undefined}
                    className={`shrink-0 transition-[transform,opacity] duration-500 ${cortado ? `scale-[.86] opacity-70 ${i < pos ? 'origin-right' : 'origin-left'}` : ''}`}>
                    <Cartao d={d} />
                  </li>
                )
              })}
            </ul>
            <button type="button" onClick={() => ir(-1)} aria-label="Anterior"
              className="absolute left-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-[0_10px_25px_-10px_rgba(14,31,58,.55)] ring-1 ring-[#f1e6db] transition hover:bg-gold-500 hover:text-white sm:left-4 sm:size-12">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => ir(1)} aria-label="Próximo"
              className="absolute right-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-[0_10px_25px_-10px_rgba(14,31,58,.55)] ring-1 ring-[#f1e6db] transition hover:bg-gold-500 hover:text-white sm:right-4 sm:size-12">
              <ChevronRight className="size-6" />
            </button>
            <div className="mt-6 flex justify-center gap-2" aria-hidden>
              {dores.map((d, i) => (
                <span key={d.imagem} className={`h-2 rounded-full transition-all ${i === atual ? 'w-6 bg-gold-500' : 'w-2 bg-[#f1d9c4]'}`} />
              ))}
            </div>
            <p className="sr-only" aria-live="polite">{`${atual + 1} de ${N}: ${dores[atual].dor}`}</p>
          </>
        )}
      </div>
    </section>
  )
}

function Cartao({ d }: { d: (typeof dores)[number] }) {
  return (
    <a href="/demonstracao" className="block overflow-hidden rounded-3xl shadow-[0_22px_45px_-25px_rgba(184,80,15,.55)] ring-1 ring-[#f1e6db] transition-transform hover:-translate-y-1">
      <img src={d.imagem} alt={`${d.dor}. ${d.resposta}`} width={720} height={900} loading="lazy" decoding="async" draggable={false} className="block aspect-[4/5] w-full select-none bg-[#fff3e8] object-cover" />
    </a>
  )
}

/** Foto do fundador: coloque o arquivo em /public e o caminho aqui (ex.: '/tiago-divino-mineiro.webp'). Vazio mostra as marcas. */
const FOTO_FUNDADOR = '/tiago-diniz.webp'

const linhaDoTempo = [
  { quando: 'O começo', texto: 'O Tiago cria o Divino Mineiro, um restaurante.' },
  { quando: '4 anos de operação', texto: 'O dia a dia da equipe tocado à mão, com muito tempo e energia gastos em controle.' },
  { quando: 'Início de 2026', texto: 'Ele começa a montar processos de gestão e vê a falta de um gerente virtual.' },
  { quando: 'Hoje', texto: 'Esse gerente virou o ERP Divino, usado todo dia no próprio Divino Mineiro.' },
]

export function Historia() {
  return (
    <section id="historia" className="overflow-hidden bg-[#fff8f2] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_30%_30%,#ffd9b0,transparent_65%)]" aria-hidden />
          {FOTO_FUNDADOR ? (
            <figure className="relative">
              <img src={FOTO_FUNDADOR} alt="Tiago Diniz, fundador do Divino Mineiro e criador do ERP Divino" width="898" height="1350" loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] bg-white object-cover object-top shadow-[0_30px_60px_-30px_rgba(14,31,58,.5)]" />
              <figcaption className="absolute -bottom-5 left-1/2 flex w-[88%] -translate-x-1/2 items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_40px_-18px_rgba(14,31,58,.55)] ring-1 ring-[#f1e6db]">
                <img src="/logos/divino-mineiro.webp" alt="" aria-hidden width="150" height="150" className="size-12 shrink-0 rounded-full object-cover" />
                <span className="leading-tight">
                  <b className="block text-ink-900">Tiago Diniz</b>
                  <span className="text-sm text-ink-500">Fundador do Divino Mineiro e criador do ERP Divino</span>
                </span>
              </figcaption>
            </figure>
          ) : (
            <div className="relative grid gap-5 rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-30px_rgba(14,31,58,.45)]">
              <div className="flex items-center gap-4">
                <img src="/logos/divino-mineiro.webp" alt="Divino Mineiro" width="150" height="150" className="size-20 rounded-full object-cover ring-1 ring-[#f1e6db]" />
                <ArrowRight className="size-6 text-gold-500" />
                <img src="/divino-assistente-laranja.png" alt="" aria-hidden className="size-20 object-contain" />
              </div>
              <p className="lp-h text-2xl leading-snug text-ink-900">Do restaurante para o sistema que cuida da rotina por você.</p>
              <p className="text-sm text-ink-500">Divino Mineiro, onde o ERP Divino nasceu e é usado todos os dias.</p>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-bold text-gold-500">Nossa história</p>
          <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">Nasceu dentro de um restaurante, da dor de quem toca um</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700">
            <p>O ERP Divino começou no <b className="text-ink-900">Divino Mineiro</b>, o restaurante do Tiago Diniz. Depois de 4 anos à frente da operação, no início de 2026, ele começou a criar processos de gestão para o dia a dia.</p>
            <p>Foi aí que viu a necessidade de um <b className="text-ink-900">gerente virtual</b>. Ele idealizou, criou, e hoje esse gerente é o ERP Divino: o tempo e a energia que iam embora no controle manual agora estão num lugar só.</p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {linhaDoTempo.map((l, i) => (
              <li key={l.quando} className="relative rounded-2xl bg-white p-4 shadow-[0_14px_30px_-20px_rgba(184,80,15,.55)]">
                <span className="grid size-7 place-items-center rounded-full bg-gold-500 text-xs font-extrabold text-white">{i + 1}</span>
                <p className="mt-2 text-sm font-extrabold text-ink-900">{l.quando}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{l.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
