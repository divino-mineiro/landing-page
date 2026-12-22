import { useEffect, useRef, useState } from 'react'
import { Check, CheckCircle2, Crown, Pencil, Save, Send } from 'lucide-react'
import { exclusivos, funcoes, grupos, lerPlano, salvarPlano, type Funcao } from '../lib/montarPlano'
import { ContatoForm } from './ContatoForm'

const ERP_LOGIN = 'https://admin.divinoerp.com.br/login'
const LARANJA = 'bg-[linear-gradient(90deg,#ff7a18,#ff9b2f)] text-white shadow-[0_10px_24px_-10px_rgba(255,122,24,.8)] hover:brightness-105'
const DISCRETO = 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15'
const BOTAO = 'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-[15px] font-extrabold transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9b2f] disabled:cursor-not-allowed disabled:opacity-50'
const contagem = (n: number) => (n === 1 ? '1 função' : `${n} funções`)

function Caixa({ f, marcada, travada, vip = false, onChange }: { f: Funcao; marcada: boolean; travada: boolean; vip?: boolean; onChange: () => void }) {
  const ligada = vip ? 'border-[#f2c94c]/80 bg-[#f2c94c]/12' : 'border-[#ff7a18]/70 bg-[#ff7a18]/12'
  const hover = vip ? 'hover:bg-[#f2c94c]/20' : 'hover:bg-[#ff7a18]/20'
  return (
    <label className={`relative flex items-center gap-3.5 rounded-2xl border p-3.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#ff9b2f] ${
      marcada ? ligada : 'border-white/12 bg-white/[0.03]'
    } ${travada ? (marcada ? '' : 'opacity-45') : `cursor-pointer ${marcada ? hover : 'hover:border-white/30 hover:bg-white/[0.06]'}`}`}>
      <input type="checkbox" className="sr-only" checked={marcada} disabled={travada} onChange={onChange} />
      <span aria-hidden className={`grid size-6 flex-none place-items-center rounded-lg border-2 ${marcada ? (vip ? 'border-[#f2c94c] bg-[#f2c94c] text-[#2b1f00]' : 'border-[#ff7a18] bg-[#ff7a18] text-white') : 'border-white/30'}`}>
        {marcada && <Check className="size-4" strokeWidth={3.5} />}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-bold leading-tight text-white">{f.nome}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-[#a9b8d1]">{f.texto}</span>
      </span>
    </label>
  )
}

/**
 * /montar-plano: o cliente monta o plano Customer marcando e desmarcando as funções. Sem preço por enquanto.
 * Salvar guarda no navegador e trava as caixinhas; Alterar destrava. Enviar manda a lista para a equipe pelo formulário.
 */
export function MontarPlano() {
  useEffect(() => { document.title = 'Monte o seu plano — ERP Divino' }, [])
  const [salvo, setSalvo] = useState<string[] | null>(lerPlano)
  const [marcadas, setMarcadas] = useState<string[]>(() => salvo ?? [])
  const [editando, setEditando] = useState(salvo === null)
  const [guardado, setGuardado] = useState(true)
  const [enviar, setEnviar] = useState(false)
  const resumo = useRef<HTMLElement>(null)
  const formulario = useRef<HTMLDivElement>(null)

  const lista = funcoes.filter((f) => marcadas.includes(f.codigo))
  const extras = exclusivos.filter((f) => marcadas.includes(f.codigo))
  const total = lista.length
  // Marca ou limpa só as funções: os exclusivos escolhidos continuam.
  const todas = total === funcoes.length
  const marcarTodas = () => setMarcadas([...(todas ? [] : funcoes.map((f) => f.codigo)), ...extras.map((f) => f.codigo)])
  const trocar = (codigo: string) => setMarcadas((m) => (m.includes(codigo) ? m.filter((c) => c !== codigo) : [...m, codigo]))

  function salvar() {
    const codigos = [...lista, ...extras].map((f) => f.codigo)
    setGuardado(salvarPlano(codigos))
    setSalvo(codigos)
    setEditando(false)
    requestAnimationFrame(() => resumo.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  }
  function alterar() {
    setEditando(true)
    setEnviar(false)
    // No celular o resumo fica no fim da página: volta para as caixinhas.
    if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function cancelar() { if (salvo) setMarcadas(salvo); setEditando(false) }
  function abrirEnvio() {
    setEnviar(true)
    requestAnimationFrame(() => formulario.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }

  return (
    <div className="min-h-svh overflow-x-clip bg-[#00182b] bg-[radial-gradient(900px_520px_at_15%_-5%,rgba(255,122,24,.18),transparent_60%),radial-gradient(900px_600px_at_95%_10%,rgba(59,91,219,.22),transparent_60%)] text-[#f7f9fc]">
      <div className={`mx-auto max-w-6xl px-5 pt-8 lg:pb-16 ${editando ? 'pb-32' : 'pb-16'}`}>
        <header className="flex items-center justify-between">
          <a href="/" className="text-xl font-extrabold tracking-tight text-white">ERP <span className="text-[#ff7a18]">Divino</span></a>
          <p className="text-sm text-[#a9b8d1]">Já é cliente? <a href={ERP_LOGIN} className="font-bold text-[#ff9b2f] hover:underline">Entrar</a></p>
        </header>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h1 className="text-[clamp(1.9rem,4.6vw,2.9rem)] font-extrabold leading-tight tracking-tight">Monte o plano do <span className="whitespace-nowrap text-[#ff7a18]">seu jeito</span></h1>
          <p className="mt-3 text-[#a9b8d1]">Marque o que a sua empresa usa e desmarque o que não precisa. Depois é só salvar, e dá para alterar quando quiser.</p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[1fr_340px] lg:items-start">
          <div>
            <fieldset className="mb-9 rounded-[26px] border border-[#f2c94c]/50 bg-[linear-gradient(160deg,rgba(242,201,76,.10),rgba(242,201,76,.02))] p-4 sm:p-6">
              <legend className="sr-only">Exclusivo do Customer</legend>
              <p aria-hidden className="flex items-center gap-2 text-lg font-extrabold text-[#f2c94c]"><Crown className="size-5" /> Exclusivo do Customer</p>
              <p className="mt-1 text-sm text-[#c9d5e8]">Um atendimento feito para a sua empresa. Só existe neste plano.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {exclusivos.map((f) => <Caixa key={f.codigo} vip f={f} marcada={marcadas.includes(f.codigo)} travada={!editando} onChange={() => trocar(f.codigo)} />)}
              </div>
            </fieldset>
            {editando && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#c9d5e8]">Agora marque as funções do sistema:</p>
                <button type="button" onClick={marcarTodas} className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-bold text-[#c9d5e8] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9b2f]">{todas ? 'Desmarcar todas' : 'Marcar todas'}</button>
              </div>
            )}
            <div className="space-y-9">
              {grupos.map((g) => (
                <fieldset key={g.titulo}>
                  <legend className="text-lg font-extrabold">{g.titulo}</legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {g.funcoes.map((f) => <Caixa key={f.codigo} f={f} marcada={marcadas.includes(f.codigo)} travada={!editando} onChange={() => trocar(f.codigo)} />)}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>

          <aside ref={resumo} className="relative mt-20 lg:sticky lg:top-32 lg:mt-24">
            <img src="/dupla-divino.webp" alt="" aria-hidden width={1200} height={800}
              className="pointer-events-none absolute -top-[108px] left-1/2 w-[200px] -translate-x-1/2 select-none [mask-image:linear-gradient(to_bottom,#000_72%,transparent)]" />
            <div className="relative rounded-[26px] border border-white/15 bg-[#0a2440] p-6">
              {!editando && <p role="status" className="mb-3 flex items-center gap-2 text-sm font-bold text-[#7ee2a8]"><CheckCircle2 className="size-5" /> Plano salvo</p>}
              <h2 className="text-2xl font-extrabold tracking-tight">Seu plano</h2>
              <p className="mt-1 text-[15px] text-[#a9b8d1]">{total ? `${contagem(total)} de ${funcoes.length}` : 'Marque pelo menos uma função do sistema.'}</p>
              {extras.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {extras.map((f) => (
                    <li key={f.codigo} className="flex gap-2.5 text-[14.5px] font-semibold leading-snug text-[#f2c94c]"><Crown className="mt-0.5 size-4 flex-none" /> {f.nome}</li>
                  ))}
                </ul>
              )}
              {total > 0 && (
                <ul className={`mt-4 space-y-2 border-t border-white/10 pt-4 ${extras.length > 2 ? 'lg:max-h-[min(170px,20vh)]' : 'lg:max-h-[min(300px,28vh)]'} lg:overflow-y-auto lg:[scrollbar-color:rgba(255,255,255,.35)_transparent] lg:[scrollbar-width:thin] ${total > 4 ? 'lg:pb-10 lg:[mask-image:linear-gradient(to_bottom,#000_calc(100%-48px),transparent)]' : ''}`}>
                  {lista.map((f) => (
                    <li key={f.codigo} className="flex gap-2.5 text-[14.5px] leading-snug text-[#dbe4f2]"><Check className="mt-0.5 size-4 flex-none text-[#ff9b2f]" strokeWidth={3} /> {f.nome}</li>
                  ))}
                </ul>
              )}
              <div className="mt-6 space-y-3">
                {editando ? (
                  <>
                    <button type="button" disabled={!total} onClick={salvar} className={`${BOTAO} ${LARANJA}`}><Save className="size-4" /> Salvar meu plano</button>
                    {salvo && <button type="button" onClick={cancelar} className={`${BOTAO} ${DISCRETO}`}>Cancelar alteração</button>}
                  </>
                ) : (
                  <>
                    {!enviar && <button type="button" onClick={abrirEnvio} className={`${BOTAO} ${LARANJA}`}><Send className="size-4" /> Enviar para a equipe</button>}
                    <button type="button" onClick={alterar} className={`${BOTAO} ${DISCRETO}`}><Pencil className="size-4" /> Alterar plano</button>
                    <p className="text-[13px] leading-relaxed text-[#a9b8d1]">{guardado ? 'Fica salvo neste navegador. A equipe só recebe quando você envia.' : 'O navegador não deixou guardar: o plano vale só enquanto esta página estiver aberta.'}</p>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>

        {enviar && !editando && (
          <div ref={formulario} className="mx-auto mt-14 max-w-2xl scroll-mt-6">
            <ContatoForm
              titulo="Envie o seu plano"
              subtitulo="A equipe recebe a lista do que você marcou e responde no seu e-mail."
              botao="Enviar meu plano"
              assuntoFixo="Plano Customer (personalizado)"
              origem="/montar-plano"
              anexo={`Plano montado no site (${contagem(total)}):\n${lista.map((f) => `- ${f.nome}`).join('\n')}${extras.length ? `\n\nExclusivos do Customer:\n${extras.map((f) => `- ${f.nome}`).join('\n')}` : ''}`}
            />
          </div>
        )}

      </div>

      {/* Celular: o botão de salvar acompanha a tela enquanto a pessoa marca. */}
      {editando && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-white/15 bg-[#0a2440] px-5 py-3 lg:hidden">
          <p className="text-sm font-bold" aria-live="polite">{contagem(total)}</p>
          <button type="button" disabled={!total} onClick={salvar} className={`${BOTAO} !w-auto !px-6 ${LARANJA}`}><Save className="size-4" /> Salvar plano</button>
        </div>
      )}
    </div>
  )
}
