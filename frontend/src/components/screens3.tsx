// Mais réplicas de telas do sistema, para a página de demonstração.
// Cada tela segue a página real do ERP (campos, colunas e textos tirados do código do sistema).
// Todos os nomes, produtos e valores são DADOS DE EXEMPLO.
import { BookOpenCheck, CalendarCog, ChevronLeft, ChevronRight, FileSpreadsheet, FileText, Megaphone, Package, Plus, PlayCircle, Repeat2, Shield, Tag, Users } from 'lucide-react'
import { Frame } from './screens'

const th = 'px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wide text-ink-500'
const td = 'px-3 py-2.5 border-t border-[#ded3c8]'

/* ---------------- Estoque (colunas da página Estoque) ---------------- */
const produtos = [
  ['Muçarela fatiada', 'Laticínios Exemplo', 'Laticínios Serra', '12,4 KG', '#f6d37a'],
  ['Farinha de trigo 5 kg', 'Marca Exemplo', 'Atacado Exemplo', '3 UN', '#e9dcc6'],
  ['Tomate italiano', 'Sem marca', 'Hortifruti Vale', '8,0 KG', '#e8573f'],
  ['Refrigerante lata', 'Marca Exemplo', 'Distribuidora Sul', '96 UN', '#c43b3b'],
  ['Shampoo profissional 1 L', 'Beleza Exemplo', 'Distribuidora Bela', '4 UN', '#7aa7d9'],
] as const

export function EstoqueScreen() {
  return (
    <Frame path={['Controle de Estoque', 'Estoque']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-lg font-bold text-ink-950">Estoque</p>
          <p className="text-[10px] text-ink-500">Quantidade atual dos produtos cadastrados nos fornecedores.</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white"><Package className="size-3.5" /> Atualizar produto</span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
        <table className="w-full min-w-[560px]">
          <thead className="bg-paper-2/70"><tr>{['Produto', 'Marca', 'Fornecedor', 'Quantidade', 'Última atualização'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {produtos.map(([n, m, f, q, c]) => (
              <tr key={n}>
                <td className={td}><span className="flex items-center gap-2.5"><span className="grid size-8 shrink-0 place-items-center rounded-lg" style={{ background: c }}><Package className="size-4 text-white/90" /></span><b className="text-ink-900">{n}</b></span></td>
                <td className={td}><span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-gold-600">{m}</span></td>
                <td className={`${td} text-ink-700`}>{f}</td>
                <td className={`${td} font-bold tabular-nums text-ink-900`}>{q}</td>
                <td className={`${td} tabular-nums text-ink-500`}>16/12/2026, 09:12</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

/* ---------------- Inventário: os bens da empresa, com etiquetas ---------------- */
export function InventarioScreen() {
  const ativos = [
    ['Maquininha de cartão', 'Marca Exemplo', '3', ['INV-001', 'INV-002', 'INV-003']],
    ['Freezer horizontal', 'Marca Exemplo', '2', ['INV-010', 'INV-011']],
    ['Tablet do ponto', 'Marca Exemplo', '1', ['INV-020']],
  ] as const
  return (
    <Frame path={['Controle de Estoque', 'Inventário']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-lg font-bold text-ink-950">Inventário</p>
        <span className="flex items-center gap-1.5 rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white"><Plus className="size-3.5" /> Cadastrar ativo</span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
        <table className="w-full min-w-[460px]">
          <thead className="bg-paper-2/70"><tr>{['Categoria / ativo', 'Marca', 'Quantidade', 'Etiquetas'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {ativos.map(([n, m, q, et]) => (
              <tr key={n}>
                <td className={`${td} font-bold text-ink-900`}>{n}</td>
                <td className={`${td} text-ink-700`}>{m}</td>
                <td className={`${td} font-bold tabular-nums`}>{q}</td>
                <td className={td}><span className="flex flex-wrap gap-1">{et.map((e) => <span key={e} className="flex items-center gap-1 rounded-md bg-paper-2 px-1.5 py-0.5 text-[9px] font-semibold text-ink-700"><Tag className="size-2.5" />{e}</span>)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

/* ---------------- Ficha técnica: o guia de como fazer, vinculado à tarefa ---------------- */
export function FichaTecnicaScreen() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Frame path={['Colaboradores', 'Ficha Técnica']}>
        <p className="text-lg font-bold text-ink-950">Limpeza da coifa</p>
        <p className="text-[10px] text-ink-500">Instruções para as atividades da operação.</p>
        <div className="mt-3 rounded-xl border border-[#ded3c8] bg-white p-3 text-xs leading-relaxed text-ink-800">
          <p className="font-semibold text-ink-900">Passo a passo</p>
          <p>1. Desligue o exaustor e espere esfriar.</p>
          <p>2. Retire os filtros e deixe de molho com desengordurante.</p>
          <p>3. Limpe a parte interna com pano e escova.</p>
          <p>4. Recoloque os filtros secos e tire a foto da conclusão.</p>
        </div>
        <div className="mt-3 space-y-2 text-xs">
          {[[FileText, 'passo-a-passo.pdf'], [PlayCircle, 'como-limpar.mp4']].map(([I, n]) => {
            const Ic = I as typeof FileText
            return <div key={n as string} className="flex items-center gap-2 rounded-xl border border-[#ded3c8] bg-white px-3 py-2"><Ic className="size-4 text-gold-500" /><span className="font-semibold text-ink-900">{n as string}</span></div>
          })}
        </div>
      </Frame>
      <Frame path={['Tickets', 'Tarefas']}>
        <div className="rounded-xl border border-[#ded3c8] bg-white p-3">
          <p className="text-[10px] font-bold text-gold-600">Ticket #1565</p>
          <p className="text-sm font-bold text-ink-900">Limpeza da coifa</p>
          <p className="mt-1 text-[10px] text-ink-500">Prazo: 15/12/2026</p>
          <span className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-ink-900 py-2 text-xs font-semibold text-white"><BookOpenCheck className="size-4" /> Ficha técnica</span>
          <p className="mt-2 text-center text-[10px] text-ink-500">Abre o guia direto na tarefa</p>
        </div>
      </Frame>
    </div>
  )
}

/* ---------------- Agenda: recorrente, semanal ou agendada + regra única de dias ---------------- */
export function AgendaScreen() {
  const ags = [
    ['Abrir o caixa', 'Recorrente', 'Todos os dias, exceto Segunda-feira. • abre às 08:00'],
    ['Limpeza da coifa', 'Semanal', 'Terça-feira, Sexta-feira. • abre às 15:00'],
    ['Lista de compras', 'Semanal', 'Sexta-feira. • abre às 16:00'],
    ['Dedetização', 'Agendada', '22/12/2026 • abre às 08:00'],
  ] as const
  return (
    <Frame path={['Tickets', 'Agenda']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><p className="text-lg font-bold text-ink-950">Agenda</p><p className="text-[10px] text-ink-500">Crie tarefas recorrentes, semanais ou para datas específicas.</p></div>
        <div className="flex gap-1.5">
          <span className="flex items-center gap-1 rounded-xl border border-[#ded3c8] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink-900"><CalendarCog className="size-3.5" /> Dias de recorrência</span>
          <span className="flex items-center gap-1 rounded-xl bg-gold-500 px-2.5 py-1.5 text-[11px] font-semibold text-white"><Plus className="size-3.5" /> Criar agenda</span>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        {ags.map(([n, tipo, r]) => (
          <div key={n} className="flex items-center gap-3 rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-orange-100 text-gold-500"><Repeat2 className="size-4" /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink-900">{n}</p><p className="truncate text-[10px] text-ink-500">{r}</p></div>
            <span className="rounded-full bg-paper-2 px-2 py-0.5 text-[9px] font-semibold text-ink-700">{tipo}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- Calendário de escala: anotações do dia e feriados ---------------- */
const tipos = {
  Folga: 'bg-sky-100 text-sky-800',
  Presença: 'bg-emerald-100 text-emerald-800',
  Falta: 'bg-red-100 text-red-800',
  Extra: 'bg-amber-100 text-amber-800',
  'Banco de horas': 'bg-violet-100 text-violet-800',
  Feriado: 'bg-orange-100 text-gold-600',
} as const
type TipoAnot = keyof typeof tipos
export function EscalaScreen() {
  const notas: Record<number, [TipoAnot, string][]> = {
    2: [['Folga', 'Ana']], 4: [['Extra', 'Bruno']], 8: [['Falta', 'Carla']], 10: [['Folga', 'Diego']],
    12: [['Banco de horas', 'Ana']], 16: [['Presença', 'Bruno']], 19: [['Extra', 'Carla']], 25: [['Feriado', 'Natal']], 29: [['Folga', 'Bruno']],
  }
  const vazios = 1 // dezembro/2026 começa numa terça
  return (
    <Frame path={['Colaboradores', 'Calendário de escala']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><p className="text-lg font-bold text-ink-950">Calendário de escala</p><p className="text-[10px] text-ink-500">Quadro de folgas, presenças, faltas, extras, banco de horas e feriados da equipe.</p></div>
        <span className="flex items-center gap-1 text-xs font-bold text-ink-900"><ChevronLeft className="size-4" /> Dezembro de 2026 <ChevronRight className="size-4" /></span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-[9px]">
        {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d) => <span key={d} className="px-1 font-semibold text-ink-500">{d}</span>)}
        {Array.from({ length: vazios }).map((_, i) => <span key={`v${i}`} />)}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <div key={d} className="min-h-12 rounded-lg border border-[#ded3c8] bg-white p-1">
            <p className="font-bold text-ink-700">{d}</p>
            {(notas[d] || []).map(([t, q]) => <p key={q} className={`mt-0.5 truncate rounded px-1 font-semibold ${tipos[t]}`}>{t === 'Feriado' ? q : `${t} · ${q}`}</p>)}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 text-[9px] font-semibold">
        {(Object.keys(tipos) as TipoAnot[]).map((t) => <span key={t} className={`rounded-full px-2 py-0.5 ${tipos[t]}`}>{t}</span>)}
      </div>
    </Frame>
  )
}

/* ---------------- Mural: publicações para toda a equipe ou para um público ---------------- */
export function MuralScreen() {
  const posts = [
    ['Reunião de equipe', 'Sexta às 15h, todos na cozinha. É rapidinho.', 'Toda a equipe', 'hoje, 09:12'],
    ['Novo fornecedor de embalagens', 'A partir de segunda os pedidos de embalagem vão para o novo fornecedor.', 'Público selecionado', 'ontem, 17:40'],
  ] as const
  return (
    <Frame path={['Mural']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2"><Megaphone className="size-5 text-gold-500" /><div><p className="text-lg font-bold text-ink-950">Mural</p><p className="text-[10px] text-ink-500">Avisos, novidades e informações para as pessoas certas.</p></div></div>
        <span className="flex items-center gap-1 rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white"><Plus className="size-3.5" /> Nova publicação</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {posts.map(([t, m, p, q]) => (
          <div key={t} className="rounded-xl border border-[#ded3c8] bg-white p-3">
            <div className="flex items-center justify-between gap-2 text-[10px] text-ink-500">
              <span className="rounded-full bg-orange-50 px-2 py-0.5 font-semibold text-gold-600">{p}</span><span>{q}</span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-ink-900">{t}</p>
            <p className="text-xs text-ink-700">{m}</p>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- Relatórios (seções da página Relatórios) ---------------- */
export function RelatoriosScreen() {
  const secoes = ['Mural', 'Ranking', 'Ponto', 'Tarefas', 'Colaboradores', 'Calendário de escala', 'Zona de tarefas', 'Motoboys', 'Diaristas', 'Fornecedores', 'Solicitações', 'Boletos', 'PIX', 'CMV', 'Despesas fixas']
  const linhas = [['Hortifruti Vale', '24/12/2026', 'R$ 540,00', 'Pendente'], ['Laticínios Serra', '22/12/2026', 'R$ 1.230,50', 'Pendente'], ['Distribuidora Sul', '18/12/2026', 'R$ 880,00', 'Pago']]
  return (
    <Frame path={['Sistema', 'Relatórios']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><p className="text-lg font-bold text-ink-950">Relatórios</p><p className="text-[10px] text-ink-500">Consulte o histórico salvo no sistema por assunto e período.</p></div>
        <div className="flex gap-1.5 text-[10px] font-semibold">
          <span className="flex items-center gap-1 rounded-lg border border-orange-300 px-2 py-1 text-gold-600"><FileSpreadsheet className="size-3.5" /> Baixar Excel</span>
          <span className="flex items-center gap-1 rounded-lg border border-[#ded3c8] bg-white px-2 py-1 text-ink-800"><FileText className="size-3.5" /> Salvar PDF</span>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[150px_1fr]">
        <div className="hidden flex-col gap-1 rounded-xl border border-[#ded3c8] bg-white p-2 text-[11px] sm:flex">
          {secoes.map((s) => <span key={s} className={`rounded-lg px-2 py-1 ${s === 'Boletos' ? 'bg-gold-500 font-semibold text-white' : 'text-ink-700'}`}>{s}</span>)}
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
          <table className="w-full min-w-[380px]">
            <thead className="bg-paper-2/70"><tr>{['Fornecedor', 'Vencimento', 'Valor', 'Status'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>
              {linhas.map(([f, v, r, s]) => (
                <tr key={f}><td className={`${td} font-bold text-ink-900`}>{f}</td><td className={td}>{v}</td><td className={`${td} tabular-nums`}>{r}</td>
                  <td className={td}><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${s === 'Pago' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>{s}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Frame>
  )
}

/* ---------------- Grupos de acesso e auditoria ---------------- */
export function AcessosScreen() {
  const grupos = [['Gerência', ['Tarefas', 'Agenda', 'Ponto', 'P2P', 'Financeiro']], ['Cozinha', ['Tarefas', 'Meu ponto', 'Estoque']], ['Caixa', ['PIX', 'Boletos', 'Meu ponto']]] as const
  const log = [['10:42', 'Carla Nunes', 'Atualizou', 'Agenda'], ['10:15', 'Bruno Reis', 'Criou', 'Solicitação'], ['09:58', 'Ana Lima', 'Entrou', 'Login']]
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Frame path={['Sistema', 'Grupos']}>
        <div className="flex items-center gap-2"><Users className="size-5 text-gold-500" /><div><p className="text-lg font-bold text-ink-950">Grupos</p><p className="text-[10px] text-ink-500">Defina módulos, criação de tarefas e acesso individual aos colaboradores.</p></div></div>
        <div className="mt-3 space-y-2">
          {grupos.map(([g, mods]) => (
            <div key={g} className="rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
              <p className="text-sm font-bold text-ink-900">{g}</p>
              <p className="mt-1 flex flex-wrap gap-1">{mods.map((m) => <span key={m} className="rounded-full bg-orange-50 px-2 py-0.5 text-[9px] font-semibold text-gold-600">{m}</span>)}</p>
            </div>
          ))}
        </div>
      </Frame>
      <Frame path={['Sistema', 'Auditoria']}>
        <div className="flex items-center gap-2"><Shield className="size-5 text-gold-500" /><div><p className="text-lg font-bold text-ink-950">Auditoria</p><p className="text-[10px] text-ink-500">Acompanhe logins e alterações registradas no sistema.</p></div></div>
        <div className="mt-3 overflow-hidden rounded-xl border border-[#ded3c8] bg-white text-xs">
          {log.map(([h, q, a, m]) => (
            <div key={h} className="grid grid-cols-[48px_1fr_auto] items-center gap-2 border-t border-[#ded3c8] px-3 py-2.5 first:border-t-0">
              <span className="font-bold tabular-nums text-gold-600">{h}</span>
              <span className="font-semibold text-ink-900">{q}</span>
              <span className="text-ink-700">{a} · {m}</span>
            </div>
          ))}
        </div>
      </Frame>
    </div>
  )
}
