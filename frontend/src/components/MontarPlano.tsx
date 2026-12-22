import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, CheckCircle2, Crown, CreditCard, Pencil, Save, Send, Users } from 'lucide-react'
import { BASE_MENSAL, ehPacote, etiquetaPreco, exclusivos, funcoes, funcoesSistema, grupos, lerPlano, pesoDe, reais, salvarPlano, totais, USUARIOS_GRATIS, type Funcao } from '../lib/montarPlano'
import { origemDoPlano } from '../lib/voltar'
import { ContatoForm } from './ContatoForm'
import { Footer } from './Footer'

const ERP_LOGIN = 'https://admin.divinoerp.com.br/login'
const LARANJA = 'bg-[linear-gradient(90deg,#ff7a18,#ff9b2f)] text-white shadow-[0_10px_24px_-10px_rgba(255,122,24,.8)] hover:brightness-105'
const DISCRETO = 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15'
const BOTAO = 'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-[15px] font-extrabold transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9b2f] disabled:cursor-not-allowed disabled:opacity-50'
const contagem = (n: number) => (n === 1 ? '1 função' : `${n} funções`)

/** Selo do peso da função: Leve, Médio, Pesado ou Exclusivo (barrinhas como sinal de celular). */
function Peso({ f }: { f: Funcao }) {
  const peso = pesoDe(f)
  const n = { Leve: 1, Médio: 2, Pesado: 3, Exclusivo: 3, Usuários: 2 }[peso]
  const cor = peso === 'Usuários' ? 'bg-[#7cb8ff]' : peso === 'Exclusivo' ? 'bg-[#f2c94c]' : peso === 'Pesado' ? 'bg-[#ff7a18]' : peso === 'Médio' ? 'bg-[#ffb366]' : 'bg-[#7ee2a8]'
  return (
    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#a9b8d1]" title={`Peso: ${peso}`}>
      <span aria-hidden className="flex items-end gap-[2px]">
        {[1, 2, 3].map((i) => <span key={i} className={`w-[3px] rounded-sm ${i <= n ? cor : 'bg-white/20'}`} style={{ height: 4 + i * 3 }} />)}
      </span>
      {peso}
    </span>
  )
}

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
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-tight text-white">{f.nome}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-[#a9b8d1]">{f.texto}</span>
      </span>
      <span className="flex flex-none flex-col items-end gap-1 text-right">
        <span className={`whitespace-nowrap text-[13px] font-extrabold ${vip ? 'text-[#f2c94c]' : 'text-[#ffb366]'}`}>{etiquetaPreco(f)}</span>
        <Peso f={f} />
      </span>
    </label>
  )
}

/**
 * /montar-plano: o cliente monta o plano Customer marcando e desmarcando as funções. Cada uma soma um valor (lib/montarPlano); "Contratar" leva ao /checkout com a lista.
 * Salvar guarda no navegador e trava as caixinhas; Alterar destrava. Enviar manda a lista para a equipe pelo formulário.
 */
export function MontarPlano() {
  useEffect(() => { document.title = 'Monte o seu plano — ERP Divino' }, [])
  const [salvo, setSalvo] = useState<string[] | null>(lerPlano)
  const [marcadas, setMarcadas] = useState<string[]>(() => salvo ?? [])
  const [editando, setEditando] = useState(salvo === null)
  const [guardado, setGuardado] = useState(true)
  const [enviar, setEnviar] = useState(false)
  const [origem] = useState(origemDoPlano)
  const resumo = useRef<HTMLElement>(null)
  const formulario = useRef<HTMLDivElement>(null)

  const lista = funcoesSistema.filter((f) => marcadas.includes(f.codigo))
  const pacote = funcoes.find((f) => ehPacote(f.codigo) && marcadas.includes(f.codigo))
  const extras = exclusivos.filter((f) => marcadas.includes(f.codigo))
  const total = lista.length
  const conta = totais([...lista, ...extras, ...(pacote ? [pacote] : [])])
  // Marca ou limpa só as funções: os exclusivos escolhidos continuam.
  const todas = total === funcoesSistema.length
  const marcarTodas = () => setMarcadas([...(todas ? [] : funcoesSistema.map((f) => f.codigo)), ...extras.map((f) => f.codigo), ...(pacote ? [pacote.codigo] : [])])
  // Pacotes de usuários: escolhe um (marcar o de 50 desmarca o de 25 e vice-versa).
  const trocar = (codigo: string) => setMarcadas((m) => (m.includes(codigo) ? m.filter((c) => c !== codigo) : [...m.filter((c) => !(ehPacote(codigo) && ehPacote(c))), codigo]))

  function salvar() {
    const codigos = [...lista, ...(pacote ? [pacote] : []), ...extras].map((f) => f.codigo)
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
        {/* No celular a barra fica presa no topo: o Voltar está sempre à mão, mesmo no meio da lista. */}
        <header className="sticky top-0 z-30 -mx-5 -mt-8 flex items-center justify-between gap-3 border-b border-white/10 bg-[#00182b] px-5 py-3 lg:static lg:mx-0 lg:mt-0 lg:border-0 lg:bg-transparent lg:p-0">
          <div className="flex items-center gap-4 lg:gap-6">
            <a href={origem.href} onClick={(e) => {
              if (!origem.direto || e.metaKey || e.ctrlKey || e.shiftKey) return
              e.preventDefault()
              window.history.back()
            }} className="-my-2 -ml-2 inline-flex items-center gap-1.5 rounded-xl px-2 py-2 text-[15px] font-bold text-white hover:text-[#ffb366] focus-visible:outline-2 focus-visible:outline-[#ff9b2f]"><ArrowLeft className="size-5" /> Voltar</a>
            <a href="/" className="text-lg font-extrabold tracking-tight text-white lg:text-xl">ERP <span className="text-[#ff7a18]">Divino</span></a>
          </div>
          <p className="text-sm text-[#a9b8d1]"><span className="hidden sm:inline">Já é cliente? </span><a href={ERP_LOGIN} className="font-bold text-[#ff9b2f] hover:underline">Entrar</a></p>
        </header>


        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div>
          <div className="mx-auto mb-10 max-w-2xl text-center lg:mx-0 lg:mb-12 lg:text-left">
            <h1 className="text-[clamp(1.9rem,4.6vw,2.9rem)] font-extrabold leading-tight tracking-tight">Monte o plano do <span className="whitespace-nowrap text-[#ff7a18]">seu jeito</span></h1>
            <p className="mt-3 text-[#a9b8d1]">Marque o que a sua empresa usa e desmarque o que não precisa. Depois é só salvar, e dá para alterar quando quiser.</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm font-semibold text-[#cfe3ff]"><Users className="size-4 text-[#7cb8ff]" /> Todo plano Customer já vem com {USUARIOS_GRATIS} usuários grátis</p>
          </div>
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
                  {g.funcoes.some((f) => ehPacote(f.codigo)) && <p className="mt-1 text-sm text-[#a9b8d1]">As abas Usuários, Grupos e perfis e Configurações e {USUARIOS_GRATIS} usuários já vêm grátis. Precisa de mais gente? Escolha um pacote de 25 ou de 50.</p>}
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {g.funcoes.map((f) => {
                      // Pacotes de usuários no lugar da antiga "Usuários": 25 em cima, 50 logo abaixo, ocupando duas linhas
                      // (Grupos e perfis e Configurações não aparecem aqui: vêm em todos os planos).
                      if (f.codigo === 'USUARIOS_50') return null
                      if (f.codigo === 'USUARIOS_25') {
                        const pacotes = g.funcoes.filter((x) => ehPacote(x.codigo))
                        return (
                          <div key="pacotes" className="grid gap-3 sm:row-span-2">
                            {pacotes.map((x) => <Caixa key={x.codigo} f={x} marcada={marcadas.includes(x.codigo)} travada={!editando} onChange={() => trocar(x.codigo)} />)}
                          </div>
                        )
                      }
                      return <Caixa key={f.codigo} f={f} marcada={marcadas.includes(f.codigo)} travada={!editando} onChange={() => trocar(f.codigo)} />
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>

          {/* No computador o resumo nasce a 200px do topo e fica preso nesse mesmo ponto: não se mexe ao rolar. */}
          <aside ref={resumo} className="relative mt-20 lg:sticky lg:top-[200px] lg:mt-[108px]">
            <img src="/dupla-divino.webp" alt="" aria-hidden width={1200} height={800}
              className="pointer-events-none absolute -top-[108px] left-1/2 w-[200px] -translate-x-1/2 select-none [mask-image:linear-gradient(to_bottom,#000_72%,transparent)]" />
            {/* Em telas baixas o quadro rola por dentro, para o botão nunca ficar escondido embaixo. */}
            <div className="relative rounded-[26px] border border-white/15 bg-[#0a2440] p-6 lg:max-h-[calc(100svh-216px)] lg:overflow-y-auto lg:[scrollbar-color:rgba(255,255,255,.35)_transparent] lg:[scrollbar-width:thin]">
              {!editando && <p role="status" className="mb-3 flex items-center gap-2 text-sm font-bold text-[#7ee2a8]"><CheckCircle2 className="size-5" /> Plano salvo</p>}
              <h2 className="text-2xl font-extrabold tracking-tight">Seu plano</h2>
              <p className="mt-1 text-[15px] text-[#a9b8d1]">{total ? `${contagem(total)} de ${funcoesSistema.length}` : 'Marque pelo menos uma função do sistema.'}</p>
              {extras.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {extras.map((f) => (
                    <li key={f.codigo} className="flex gap-2.5 text-[14.5px] font-semibold leading-snug text-[#f2c94c]"><Crown className="mt-0.5 size-4 flex-none" /> <span className="flex-1">{f.nome}</span><span className="whitespace-nowrap text-[13px]">{f.sobConsulta ? 'orçamento' : `R$ ${f.preco}${f.unico ? '' : '/mês'}`}</span></li>
                  ))}
                </ul>
              )}
              {total > 0 && (
                <ul className={`mt-4 space-y-2 border-t border-white/10 pt-4 ${extras.length > 2 ? 'lg:max-h-[min(170px,20vh)]' : 'lg:max-h-[min(300px,28vh)]'} lg:overflow-y-auto lg:[scrollbar-color:rgba(255,255,255,.35)_transparent] lg:[scrollbar-width:thin] ${total > 4 ? 'lg:pb-10 lg:[mask-image:linear-gradient(to_bottom,#000_calc(100%-48px),transparent)]' : ''}`}>
                  {lista.map((f) => (
                    <li key={f.codigo} className="flex gap-2.5 text-[14.5px] leading-snug text-[#dbe4f2]"><Check className="mt-0.5 size-4 flex-none text-[#ff9b2f]" strokeWidth={3} /> <span className="flex-1">{f.nome}</span><span className="whitespace-nowrap text-[13px] text-[#a9b8d1]">R$ {f.preco}</span></li>
                  ))}
                </ul>
              )}
              {total > 0 && (
                <p className="mt-4 flex gap-2.5 border-t border-white/10 pt-4 text-[14.5px] leading-snug text-[#cfe3ff]">
                  <Users className="mt-0.5 size-4 flex-none text-[#7cb8ff]" /> <span className="flex-1">{pacote ? pacote.nome : `${USUARIOS_GRATIS} usuários`}</span>
                  <span className="whitespace-nowrap text-[13px]">{pacote ? `R$ ${pacote.preco}` : 'grátis'}</span>
                </p>
              )}
              {total > 0 && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="flex justify-between gap-3 text-[13px] text-[#a9b8d1]"><span>Base (acesso, segurança, backup e {USUARIOS_GRATIS} usuários)</span><span className="whitespace-nowrap">R$ {BASE_MENSAL}/mês</span></p>
                  <p className="mt-3 text-[13px] font-bold uppercase tracking-wide text-[#a9b8d1]">Total por mês</p>
                  <p className="font-extrabold leading-none tracking-tight"><span className="align-top text-lg">R$ </span><span className="text-[2.4rem]">{reais(conta.mensal)}</span></p>
                  {conta.unico > 0 && <p className="mt-2 text-[14px] font-semibold text-[#f2c94c]">+ R$ {reais(conta.unico)} uma vez (implantação)</p>}
                  {conta.consulta && <p className="mt-1 text-[13px] text-[#c9d5e8]">A função sob medida tem orçamento à parte.</p>}
                  <p className="mt-2 text-[12px] text-[#a9b8d1]">Este é o valor cobrado: PIX, boleto ou cartão, sem fidelidade.</p>
                </div>
              )}
              <div className="mt-6 space-y-3">
                {editando ? (
                  <>
                    <button type="button" disabled={!total} onClick={salvar} className={`${BOTAO} ${LARANJA}`}><Save className="size-4" /> Salvar meu plano</button>
                    {salvo && <button type="button" onClick={cancelar} className={`${BOTAO} ${DISCRETO}`}>Cancelar alteração</button>}
                  </>
                ) : (
                  <>
                    <a href={`/checkout?plano=customer&funcoes=${[...lista, ...(pacote ? [pacote] : []), ...extras].map((f) => f.codigo).join(',')}`} className={`${BOTAO} ${LARANJA}`}>
                      <CreditCard className="size-4" /> Contratar por R$ {reais(conta.mensal)}/mês
                    </a>
                    {!enviar && <button type="button" onClick={abrirEnvio} className={`${BOTAO} ${DISCRETO}`}><Send className="size-4" /> Tirar dúvidas com a equipe</button>}
                    <button type="button" onClick={alterar} className={`${BOTAO} ${DISCRETO}`}><Pencil className="size-4" /> Alterar plano</button>
                    <p className="text-[13px] leading-relaxed text-[#a9b8d1]">{guardado ? 'Pague com PIX, boleto ou cartão. Fica salvo neste navegador: dá para alterar antes de contratar.' : 'O navegador não deixou guardar: o plano vale só enquanto esta página estiver aberta.'}</p>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>

        {enviar && !editando && (
          <div ref={formulario} className="mx-auto mt-14 max-w-2xl scroll-mt-20 lg:scroll-mt-6">
            <ContatoForm
              titulo="Envie o seu plano"
              subtitulo="A equipe recebe a lista do que você marcou e responde no seu e-mail."
              botao="Enviar meu plano"
              assuntoFixo="Plano Customer (personalizado)"
              origem="/montar-plano"
              anexo={`Plano montado no site (${contagem(total)}):\n${lista.map((f) => `- ${f.nome} (R$ ${f.preco}/mês)`).join('\n')}${extras.length ? `\n\nExclusivos do Customer:\n${extras.map((f) => `- ${f.nome} (${etiquetaPreco(f)})`).join('\n')}` : ''}\n\nUsuários: ${pacote ? `${pacote.nome} (R$ ${pacote.preco}/mês)` : `${USUARIOS_GRATIS} grátis`}\nBase: R$ ${BASE_MENSAL}/mês\nTotal por mês: R$ ${reais(conta.mensal)}${conta.unico ? `\nUma vez: R$ ${reais(conta.unico)}` : ''}${conta.consulta ? '\nFunção sob medida: orçamento à parte' : ''}`}
            />
          </div>
        )}

      </div>

      <div className={editando ? 'pb-[72px] lg:pb-0' : ''}><Footer /></div>

      {/* Celular: o botão de salvar acompanha a tela enquanto a pessoa marca. */}
      {editando && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-white/15 bg-[#0a2440] px-5 py-3 lg:hidden">
          <p className="text-sm font-bold" aria-live="polite">{contagem(total)}{total > 0 && <span className="block text-base text-[#ffb366]">R$ {reais(conta.mensal)}/mês</span>}</p>
          <button type="button" disabled={!total} onClick={salvar} className={`${BOTAO} !w-auto !px-6 ${LARANJA}`}><Save className="size-4" /> Salvar plano</button>
        </div>
      )}
    </div>
  )
}
