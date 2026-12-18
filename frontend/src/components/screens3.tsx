// Mais réplicas de telas do sistema, para a página de demonstração.
// Todos os nomes, produtos e valores são DADOS DE EXEMPLO.
import { CalendarDays, ChefHat, FileSpreadsheet, FileText, Megaphone, Package, Pin, RefreshCw, Shield, Users } from 'lucide-react'
import { Frame } from './screens'

const th = 'px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wide text-ink-500'
const td = 'px-3 py-2.5 border-t border-[#ded3c8]'

/* ---------------- Estoque ---------------- */
const produtos = [
  ['Muçarela fatiada', 'Laticínios Serra', '12,4 kg', 'ok', '#f6d37a'],
  ['Farinha de trigo 5 kg', 'Atacado Bom Preço', '3 un', 'baixo', '#efe3cf'],
  ['Tomate italiano', 'Hortifruti Vale', '8,0 kg', 'ok', '#e8573f'],
  ['Pão brioche', 'Padaria Aurora', '0 un', 'zerado', '#d9a15b'],
  ['Refrigerante lata', 'Distribuidora Sul', '96 un', 'ok', '#c43b3b'],
  ['Shampoo profissional 1 L', 'Beleza Pro', '4 un', 'baixo', '#7aa7d9'],
] as const
const nivel = { ok: ['bg-emerald-100 text-emerald-700', 'Em estoque'], baixo: ['bg-amber-100 text-amber-800', 'Baixo'], zerado: ['bg-red-100 text-red-700', 'Zerado'] } as const

export function EstoqueScreen() {
  return (
    <Frame path={['Controle de Estoque', 'Estoque']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-lg font-bold text-ink-950">Estoque</p>
          <p className="text-[10px] text-ink-500">Quantidade atual dos produtos cadastrados nos fornecedores.</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white"><RefreshCw className="size-3.5" /> Atualizar produto</span>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
        <table className="w-full min-w-[520px]">
          <thead className="bg-paper-2/70"><tr>{['Produto', 'Fornecedor', 'Quantidade', 'Situação'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {produtos.map(([n, f, q, st, c]) => (
              <tr key={n}>
                <td className={td}><span className="flex items-center gap-2.5"><span className="grid size-8 shrink-0 place-items-center rounded-lg" style={{ background: c }}><Package className="size-4 text-white/90" /></span><b className="text-ink-900">{n}</b></span></td>
                <td className={`${td} text-ink-700`}>{f}</td>
                <td className={`${td} font-bold tabular-nums text-ink-900`}>{q}</td>
                <td className={td}><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${nivel[st][0]}`}>{nivel[st][1]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

/* ---------------- Inventário ---------------- */
export function InventarioScreen() {
  const linhas = [['Muçarela fatiada', '12,4 kg', '11,9 kg', '-0,5 kg'], ['Farinha de trigo 5 kg', '3 un', '3 un', '0'], ['Refrigerante lata', '96 un', '92 un', '-4 un']]
  return (
    <Frame path={['Controle de Estoque', 'Inventário']}>
      <p className="text-lg font-bold text-ink-950">Contagem de 15/12</p>
      <p className="text-[10px] text-ink-500">O sistema compara o que você contou com o que deveria ter.</p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
        <table className="w-full min-w-[420px]">
          <thead className="bg-paper-2/70"><tr>{['Produto', 'No sistema', 'Contado', 'Diferença'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {linhas.map(([n, a, b, d]) => (
              <tr key={n}><td className={`${td} font-bold text-ink-900`}>{n}</td><td className={`${td} tabular-nums`}>{a}</td><td className={`${td} tabular-nums`}>{b}</td>
                <td className={`${td} font-bold tabular-nums ${d === '0' ? 'text-emerald-700' : 'text-red-700'}`}>{d}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

/* ---------------- Ficha técnica ---------------- */
export function FichaTecnicaScreen() {
  const itens = [['Pão brioche', '1 un', 'R$ 1,90'], ['Blend bovino 160 g', '160 g', 'R$ 6,40'], ['Queijo cheddar', '2 fatias', 'R$ 1,30'], ['Bacon', '30 g', 'R$ 1,45'], ['Molho da casa', '20 g', 'R$ 0,55']]
  return (
    <Frame path={['Colaboradores', 'Ficha Técnica']}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-orange-100 text-gold-500"><ChefHat className="size-5" /></span>
          <div><p className="text-lg font-bold text-ink-950">X-Bacon da casa</p><p className="text-[10px] text-ink-500">Rende 1 porção · preparo 8 min</p></div>
        </div>
        <div className="flex gap-2 text-center text-[10px]">
          <div className="rounded-xl border border-[#ded3c8] bg-white px-3 py-1.5"><p className="text-ink-500">Custo</p><p className="text-sm font-bold text-ink-900">R$ 11,60</p></div>
          <div className="rounded-xl border border-[#ded3c8] bg-white px-3 py-1.5"><p className="text-ink-500">Venda</p><p className="text-sm font-bold text-ink-900">R$ 34,90</p></div>
          <div className="rounded-xl bg-emerald-50 px-3 py-1.5 ring-1 ring-emerald-200"><p className="text-emerald-700">Margem</p><p className="text-sm font-bold text-emerald-700">66,8%</p></div>
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-xl border border-[#ded3c8] bg-white text-xs">
        {itens.map(([n, q, v]) => (
          <div key={n} className="flex items-center justify-between border-t border-[#ded3c8] px-3 py-2 first:border-t-0">
            <span className="font-semibold text-ink-900">{n}</span><span className="text-ink-500">{q}</span><b className="tabular-nums text-ink-900">{v}</b>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- Agenda ---------------- */
const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
export function AgendaScreen() {
  const ags = [
    ['Limpeza da coifa', 'Cozinha', 'Recorrente', [1, 0, 0, 1, 0, 0, 0], '15:00'],
    ['Conferir validade dos frios', 'Estoque', 'Recorrente', [1, 1, 1, 1, 1, 1, 0], '09:30'],
    ['Lista de compras da semana', 'Compras', 'Recorrente', [0, 0, 0, 0, 1, 0, 0], '16:00'],
    ['Dedetização', 'Manutenção', 'Única', [0, 0, 0, 0, 0, 0, 0], '22/12 · 08:00'],
  ] as const
  return (
    <Frame path={['Tickets', 'Agenda']}>
      <div className="flex items-center justify-between gap-2">
        <div><p className="text-lg font-bold text-ink-950">Agenda</p><p className="text-[10px] text-ink-500">As tarefas nascem sozinhas nos dias marcados.</p></div>
        <span className="rounded-xl bg-gold-500 px-3 py-1.5 text-xs font-semibold text-white">+ Nova agenda</span>
      </div>
      <div className="mt-3 space-y-2">
        {ags.map(([n, cat, tipo, d, h]) => (
          <div key={n} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-900">{n}</p>
              <p className="text-[10px] text-ink-500">{cat} · {h}</p>
            </div>
            <div className="flex items-center gap-1">
              {tipo === 'Recorrente'
                ? dias.map((x, i) => <span key={x} className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${d[i] ? 'bg-orange-100 text-gold-600 ring-1 ring-orange-300' : 'text-ink-300'}`}>{x}</span>)
                : <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[9px] font-semibold text-sky-800">Única</span>}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- Calendário de escala ---------------- */
export function EscalaScreen() {
  const pessoas = ['Ana Lima', 'Bruno Reis', 'Carla Nunes', 'Diego Prado']
  const t = [
    ['M', 'M', 'F', 'M', 'M', 'T', 'T'],
    ['T', 'T', 'T', 'F', 'T', 'M', 'M'],
    ['F', 'M', 'M', 'M', 'F', 'T', 'T'],
    ['T', 'F', 'T', 'T', 'M', 'M', 'F'],
  ]
  const cor = { M: 'bg-amber-100 text-amber-800', T: 'bg-indigo-100 text-indigo-800', F: 'bg-paper-2 text-ink-500' } as const
  const nome = { M: 'Manhã', T: 'Tarde', F: 'Folga' } as const
  return (
    <Frame path={['Colaboradores', 'Calendário de escala']}>
      <div className="flex items-center gap-2"><CalendarDays className="size-5 text-gold-500" /><p className="text-lg font-bold text-ink-950">Semana de 21 a 27/12</p></div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#ded3c8] bg-white text-xs">
        <table className="w-full min-w-[520px]">
          <thead className="bg-paper-2/70"><tr><th className={th}>Pessoa</th>{dias.map((d) => <th key={d} className={`${th} text-center`}>{d}</th>)}</tr></thead>
          <tbody>
            {pessoas.map((p, i) => (
              <tr key={p}><td className={`${td} font-bold text-ink-900`}>{p}</td>
                {t[i].map((x, k) => <td key={k} className={`${td} text-center`}><span className={`rounded-md px-1.5 py-0.5 text-[9px] font-semibold ${cor[x as keyof typeof cor]}`}>{nome[x as keyof typeof nome]}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

/* ---------------- Mural ---------------- */
export function MuralScreen() {
  const posts = [
    ['Gerência', 'hoje, 09:12', 'Reunião rápida às 15h com toda a equipe para o cardápio de fim de ano.', true],
    ['Compras', 'ontem, 17:40', 'Novo fornecedor de embalagens a partir de segunda. Pedidos pelo sistema, como sempre.', false],
    ['RH', '14/12', 'Lembrete: a escala do Natal já está no Calendário de escala.', false],
  ] as const
  return (
    <Frame path={['Mural']}>
      <div className="flex items-center gap-2"><Megaphone className="size-5 text-gold-500" /><p className="text-lg font-bold text-ink-950">Mural de avisos</p></div>
      <div className="mt-3 space-y-2.5">
        {posts.map(([a, q, t, fixo]) => (
          <div key={t} className={`rounded-xl border bg-white p-3 ${fixo ? 'border-orange-300 ring-1 ring-orange-200' : 'border-[#ded3c8]'}`}>
            <div className="flex items-center justify-between text-[10px] text-ink-500">
              <span className="font-bold text-ink-800">{a}</span>
              <span className="flex items-center gap-1">{fixo && <Pin className="size-3 text-gold-500" />}{q}</span>
            </div>
            <p className="mt-1 text-sm text-ink-900">{t}</p>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ---------------- Relatórios ---------------- */
export function RelatoriosScreen() {
  const secoes = ['Ponto', 'Tarefas', 'Colaboradores', 'Motoboys', 'Diaristas', 'Fornecedores', 'Boletos', 'PIX', 'CMV', 'Despesas fixas']
  const linhas = [['Hortifruti Vale', '24/12/2026', 'R$ 540,00', 'Pendente'], ['Laticínios Serra', '22/12/2026', 'R$ 1.230,50', 'Pendente'], ['Distribuidora Sul', '18/12/2026', 'R$ 880,00', 'Pago']]
  return (
    <Frame path={['Sistema', 'Relatórios']}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-lg font-bold text-ink-950">Relatórios</p>
        <div className="flex gap-1.5 text-[10px] font-semibold">
          <span className="flex items-center gap-1 rounded-lg border border-orange-300 px-2 py-1 text-gold-600"><FileSpreadsheet className="size-3.5" /> Baixar Excel</span>
          <span className="flex items-center gap-1 rounded-lg border border-[#ded3c8] bg-white px-2 py-1 text-ink-800"><FileText className="size-3.5" /> Salvar PDF</span>
        </div>
      </div>
      <div className="mt-3 grid gap-3 @container sm:grid-cols-[150px_1fr]">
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

/* ---------------- Usuários, grupos e auditoria ---------------- */
export function AcessosScreen() {
  const grupos = [['Gerência', 'Tudo, menos configurações', 3], ['Cozinha', 'Tarefas, ponto, estoque', 8], ['Caixa', 'PIX, boletos, ponto', 2]] as const
  const log = [['10:42', 'Carla Nunes', 'aprovou a tarefa “Limpeza da coifa”'], ['10:15', 'Bruno Reis', 'lançou a nota da Hortifruti Vale'], ['09:58', 'Ana Lima', 'pagou o PIX da Distribuidora Sul']]
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Frame path={['Sistema', 'Grupos']}>
        <div className="flex items-center gap-2"><Users className="size-5 text-gold-500" /><p className="text-lg font-bold text-ink-950">Grupos de acesso</p></div>
        <div className="mt-3 space-y-2">
          {grupos.map(([g, d, n]) => (
            <div key={g} className="flex items-center justify-between rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
              <div><p className="text-sm font-bold text-ink-900">{g}</p><p className="text-[10px] text-ink-500">{d}</p></div>
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-gold-600">{n} pessoas</span>
            </div>
          ))}
        </div>
      </Frame>
      <Frame path={['Sistema', 'Auditoria']}>
        <div className="flex items-center gap-2"><Shield className="size-5 text-gold-500" /><p className="text-lg font-bold text-ink-950">Quem fez o quê</p></div>
        <div className="mt-3 space-y-2 text-xs">
          {log.map(([h, q, o]) => (
            <div key={h} className="flex gap-3 rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
              <span className="font-bold tabular-nums text-gold-600">{h}</span>
              <p className="text-ink-800"><b className="text-ink-900">{q}</b> {o}</p>
            </div>
          ))}
        </div>
      </Frame>
    </div>
  )
}
