import { ArrowRight, Bell, Check, ChevronLeft, ChevronRight, ClipboardCheck, ScanFace, TrendingUp, Wallet, type LucideIcon } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { brand } from '../content'
import { setIntent } from '../lib/intent'
import { DashboardScreen } from './screens'
import { BoletoModal, CmvMobile, MensagemMobile, PixModal, SolicitacaoMobile, SolicitacoesMobile } from './screens2'

/**
 * Topo da landing em carrossel (como o da Company Hero): um slide por vez, abas com barra de
 * progresso embaixo, setas, arrastar no celular. As seções que antes desciam viraram slides; os
 * links do menu (#equipe, #recursos, #compras, #pagamentos, #visao-geral) abrem o slide certo.
 */

const DURACAO = 7000

const an = (i: number) => ({ '--i': i }) as CSSProperties

function Botao({ href, children, intent }: { href: string; children: ReactNode; intent?: boolean }) {
  return <a href={href} onClick={() => intent && setIntent('demo')} className="hc-bt">{children}<ArrowRight className="size-4" /></a>
}
function Botao2({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="hc-bt2">{children}</a>
}
function Nota() {
  return <p className="hc-an mt-3 text-center text-xs text-white/55" style={an(6)}>Telas do sistema com dados fictícios</p>
}

const recursos: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: ScanFace, t: 'Controla o ponto', d: 'Ponto pelo rosto no tablet da entrada. Faltas, atrasos e saldo calculados sozinhos.' },
  { icon: ClipboardCheck, t: 'Cobra a rotina', d: 'Tarefas com foto obrigatória, aprovação do gestor e ranking de pontos da equipe.' },
  { icon: TrendingUp, t: 'Vigia os preços', d: 'Foto da nota fiscal mostra na hora o que o fornecedor aumentou.' },
  { icon: Wallet, t: 'Cuida das contas', d: 'Boleto lido pela câmera, QR Code de PIX, extrato conciliado e DRE do mês.' },
  { icon: Bell, t: 'Fecha a semana', d: 'Diárias, fretes e pagamentos de motoboys e diaristas, com aviso de pendência.' },
]

type Slide = { id: string; aba: string; fundo?: string; copia: ReactNode; visual?: ReactNode }

const slides: Slide[] = [
  {
    id: 'topo', aba: 'Início', fundo: '/hero-escritorio.webp',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>{brand.name}</span>
        <h1 className="hc-tt hc-an" style={an(1)}>O gerente que <em>nunca tira folga</em></h1>
        <p className="hc-tx hc-an" style={an(2)}>Passa o serviço para a equipe, confere com foto, controla o ponto, vigia os preços e te avisa quando algo sai do trilho.</p>
        <div className="hc-an mt-2 flex flex-wrap gap-3" style={an(3)}><Botao href="/contratar">Contratar agora</Botao><Botao2 href="#recursos">Ver o que ele faz</Botao2></div>
      </>
    ),
  },
  {
    id: 'equipe', aba: 'Sua equipe',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>Faça mais</span>
        <h2 className="hc-tt hc-an" style={an(1)}>Faça mais com a sua equipe, com <em>menos correria</em></h2>
        <p className="hc-tx hc-an" style={an(2)}>O {brand.name} nasceu dentro de um restaurante em operação. Ele assume a parte repetitiva da gerência para você cuidar do que importa.</p>
        <ul className="hc-an space-y-2.5" style={an(3)}>
          {['A rotina acontece mesmo quando você não está lá', 'Nada fica no "eu fiz": tudo tem foto e registro', 'Você fica sabendo dos problemas antes que cresçam'].map((t) => (
            <li key={t} className="flex gap-3 text-white/90"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500"><Check className="size-3" strokeWidth={3} /></span>{t}</li>
          ))}
        </ul>
        <div className="hc-an mt-2" style={an(4)}><Botao href="#contato" intent>Quero conhecer</Botao></div>
      </>
    ),
    visual: <img src="/dispositivos-divino.webp" alt="ERP Divino no tablet, no notebook e no celular" width="1671" height="941" loading="lazy" className="hc-an hc-flutua w-[118%] max-w-none drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]" style={an(2)} />,
  },
  {
    id: 'recursos', aba: 'O que ele faz',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>O que ele faz</span>
        <h2 className="hc-tt hc-an" style={an(1)}>Cada tarefa de um bom gerente, <em>todos os dias</em></h2>
        <p className="hc-tx hc-an" style={an(2)}>Ponto, rotina, preços, contas e a semana dos motoboys e diaristas. E mais de 30 telas: estoque, compras, agenda, escala, relatórios e permissões.</p>
        <div className="hc-an mt-2" style={an(3)}><Botao href="/demonstracao">Ver todas as telas</Botao></div>
      </>
    ),
    visual: (
      <div className="grid w-full gap-2.5">
        {recursos.map((r, i) => (
          <div key={r.t} className="hc-an hc-vidro flex items-start gap-3 px-4 py-3" style={an(i + 1)}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold-500/90"><r.icon className="size-[18px]" /></span>
            <div><p className="text-[15px] font-bold">{r.t}</p><p className="mt-0.5 text-[13px] leading-snug text-white/75">{r.d}</p></div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'compras', aba: 'Compras',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>Compras</span>
        <h2 className="hc-tt hc-an" style={an(1)}>Do pedido ao fornecedor em <em>três toques</em></h2>
        <p className="hc-tx hc-an" style={an(2)}>Crie a solicitação, veja ela pronta e clique no WhatsApp: a mensagem personalizada para o seu fornecedor já vai escrita.</p>
        <ol className="hc-an flex flex-wrap gap-2" style={an(3)}>
          {['Crie a solicitação', 'Ela fica pronta na lista', 'Envie pelo WhatsApp'].map((t, i) => (
            <li key={t} className="flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-semibold"><span className="grid size-6 place-items-center rounded-full bg-gold-500 text-xs">{i + 1}</span>{t}</li>
          ))}
        </ol>
      </>
    ),
    visual: (
      <div className="w-full">
        <div className="relative mx-auto h-[370px] w-full max-w-[500px]">
          <div className="hc-an absolute top-6 left-0 origin-top-left scale-[0.6] -rotate-6" style={an(1)}><SolicitacaoMobile /></div>
          <div className="hc-an absolute top-0 left-1/2 z-10 -translate-x-1/2 origin-top scale-[0.66]" style={an(2)}><div className="-translate-x-1/2"><SolicitacoesMobile /></div></div>
          <div className="hc-an absolute top-6 right-0 origin-top-right scale-[0.6] rotate-6" style={an(3)}><MensagemMobile /></div>
        </div>
        <Nota />
      </div>
    ),
  },
  {
    id: 'pagamentos', aba: 'Pagamentos',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>Fornecedores e pagamentos</span>
        <h2 className="hc-tt hc-an" style={an(1)}>Fornecedores, PIX e boletos <em>sem perder nada</em></h2>
        <p className="hc-tx hc-an" style={an(2)}>Produtos e preços de cada fornecedor, PIX com QR Code pronto para pagar, boletos com código de barras e as despesas fixas do mês.</p>
        <div className="hc-an mt-2" style={an(3)}><Botao href="#contato" intent>Agendar demonstração</Botao></div>
      </>
    ),
    visual: (
      <div className="w-full">
        <div className="relative mx-auto h-[380px] w-full max-w-[480px]">
          <div className="hc-an absolute top-0 left-0 w-[86%] origin-top-left scale-[0.92]" style={an(1)}><PixModal /></div>
          <div className="hc-an hc-flutua absolute right-0 bottom-0 w-[78%] origin-bottom-right scale-[0.9]" style={an(2)}><BoletoModal /></div>
        </div>
        <Nota />
      </div>
    ),
  },
  {
    id: 'visao-geral', aba: 'Visão geral',
    copia: (
      <>
        <span className="hc-ey hc-an" style={an(0)}>Visão geral</span>
        <h2 className="hc-tt hc-an" style={an(1)}>Você acompanha tudo <em>de onde estiver</em></h2>
        <p className="hc-tx hc-an" style={an(2)}>Pagamentos, boletos, PIX, tarefas e agendas numa tela só, no celular ou no computador. Cada pessoa vê só o que pode ver.</p>
        <div className="hc-an mt-2" style={an(3)}><Botao href="#contato" intent>Agendar demonstração</Botao></div>
      </>
    ),
    visual: (
      <div className="w-full">
        <div className="relative mx-auto h-[370px] w-full max-w-[520px]">
          <div className="hc-an hc-vidro absolute inset-x-0 top-0 h-[300px] overflow-hidden p-3" style={an(1)}>
            <div className="pointer-events-none w-[200%] origin-top-left scale-50 select-none" aria-hidden><DashboardScreen /></div>
          </div>
          <div className="hc-an absolute -bottom-2 -left-4 origin-bottom-left scale-[0.52]" style={an(2)}><CmvMobile /></div>
        </div>
        <Nota />
      </div>
    ),
  },
]


export function HeroCarrossel() {
  const [atual, setAtual] = useState(0)
  const [parado, setParado] = useState(false)
  const [visivel, setVisivel] = useState(true)
  const [semAuto] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const raiz = useRef<HTMLElement>(null)
  const toque = useRef<{ x: number; y: number } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const restante = useRef(DURACAO)
  const inicio = useRef(0)

  const ir = useCallback((i: number) => {
    setAtual((i + slides.length) % slides.length)
    restante.current = DURACAO
    inicio.current = Date.now()
  }, [])

  // Avança sozinho; pausa com o mouse no texto ou nas abas, e quando a página não está visível.
  useEffect(() => {
    window.clearTimeout(timer.current)
    if (semAuto || parado || !visivel) {
      restante.current = Math.max(400, restante.current - (Date.now() - inicio.current))
      return
    }
    inicio.current = Date.now()
    timer.current = window.setTimeout(() => ir(atual + 1), restante.current)
    return () => window.clearTimeout(timer.current)
  }, [atual, parado, visivel, semAuto, ir])

  useEffect(() => {
    const vis = () => setVisivel(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting && !document.hidden), { threshold: 0.3 })
    if (raiz.current) obs.observe(raiz.current)
    return () => { document.removeEventListener('visibilitychange', vis); obs.disconnect() }
  }, [])

  // Links do menu: #compras, #pagamentos... abrem o slide e sobem até o topo.
  useEffect(() => {
    const porHash = () => {
      const i = slides.findIndex((s) => '#' + s.id === window.location.hash)
      if (i >= 0) { ir(i); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    }
    porHash()
    window.addEventListener('hashchange', porHash)
    return () => window.removeEventListener('hashchange', porHash)
  }, [ir])

  const teclado = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') ir(atual + 1)
    if (e.key === 'ArrowLeft') ir(atual - 1)
  }

  return (
    <section
      ref={raiz} id="topo" aria-roledescription="carrossel" aria-label="Conheça o ERP Divino"
      className={`hc ${parado ? 'parado' : ''} ${semAuto ? 'sem-auto' : ''}`} onKeyDown={teclado}
      onTouchStart={(e) => { toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        const t = toque.current; toque.current = null
        if (!t) return
        const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(atual + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="hc-vp">
        <div className="hc-trk" style={{ transform: `translateX(-${atual * 100}%)` }}>
          {slides.map((s, i) => (
            <div key={s.id} className={`hc-sl ${s.fundo ? 'foto' : ''} ${i === atual ? 'on' : ''}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} de ${slides.length}: ${s.aba}`} aria-hidden={i !== atual} inert={i !== atual}>
              {s.fundo && <><img src={s.fundo} alt="" className="hc-bgi" width="1875" height="839" fetchPriority={i === 0 ? 'high' : 'low'} loading={i === 0 ? 'eager' : 'lazy'} /><div className="hc-sh" /></>}
              <div className="hc-in">
                <div className="hc-cp" onPointerEnter={() => setParado(true)} onPointerLeave={() => setParado(false)}>{s.copia}</div>
                {s.visual ? <div className="hc-vis">{s.visual}</div> : <div className="hidden lg:block" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hc-ctl" onPointerEnter={() => setParado(true)} onPointerLeave={() => setParado(false)}>
        <div className="hc-ctl-in">
          <div className="hc-tabs" role="tablist" aria-label="Escolher slide">
            {slides.map((s, i) => (
              <button key={s.id + atual} type="button" role="tab" aria-selected={i === atual} className={`hc-tab ${i === atual ? 'on' : ''} ${i < atual ? 'feito' : ''}`} onClick={() => ir(i)} style={{ '--dur': `${DURACAO}ms` } as CSSProperties}>
                <span>{s.aba}</span>
                <span className="hc-bar"><span className="hc-fill" /></span>
              </button>
            ))}
          </div>
          <div className="hc-arr">
            <button type="button" onClick={() => ir(atual - 1)} aria-label="Slide anterior"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => ir(atual + 1)} aria-label="Próximo slide"><ChevronRight className="size-5" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
