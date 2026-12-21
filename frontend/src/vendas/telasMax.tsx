// Telas de exemplo da landing do Max (/max): cada uma mostra exatamente o recurso do bloco.
import { CheckCircle2, Headset, Shield, TabletSmartphone, TrendingDown, TrendingUp } from 'lucide-react'
import { Frame } from '../components/screens'
import { useInView } from '../lib/motion'

/** CMV completo: evolução do preço do mesmo produto por fornecedor. */
export function EvolucaoPrecosScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const meses = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
  const linhas = [
    { f: 'Atacadista Exemplo', v: [8.9, 9.2, 9.6, 9.9, 10.4, 10.9], cor: '#dc5a0c' },
    { f: 'Distribuidora Sul', v: [9.1, 9.1, 9.0, 9.2, 9.3, 9.3], cor: '#0e1f3a' },
  ]
  const min = 8.5, max = 11.2
  const x = (i: number) => 10 + i * 56
  const y = (v: number) => 110 - ((v - min) / (max - min)) * 100
  return (
    <div ref={ref}>
      <Frame path={['CMV', 'Evolução de preços']}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-ink-900">Muçarela 1 kg · por fornecedor</p>
            <p className="text-xs text-ink-500">Últimos 6 meses</p>
          </div>
        </div>
        <svg viewBox="0 0 300 130" className="mt-2 w-full">
          {[0, 1, 2, 3].map((i) => <line key={i} x1="10" x2="290" y1={10 + i * 33} y2={10 + i * 33} stroke="#eee3d8" />)}
          {linhas.map((l) => (
            <polyline key={l.f} fill="none" stroke={l.cor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              points={l.v.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
              style={{ strokeDasharray: 400, strokeDashoffset: inView ? 0 : 400, transition: 'stroke-dashoffset 1.4s ease' }} />
          ))}
          {meses.map((m, i) => <text key={m} x={x(i)} y="127" fontSize="9" textAnchor="middle" fill="#8a7d72">{m}</text>)}
        </svg>
        <div className="mt-2 grid gap-1.5 text-xs">
          <p className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2">
            <span className="flex items-center gap-2 font-semibold text-ink-900"><span className="size-2.5 rounded-full bg-[#dc5a0c]" />Atacadista Exemplo</span>
            <span className="flex items-center gap-1 font-bold text-red-600"><TrendingUp className="size-3.5" />+22% · R$ 10,90</span>
          </p>
          <p className="flex items-center justify-between rounded-lg bg-paper-2/70 px-3 py-2">
            <span className="flex items-center gap-2 font-semibold text-ink-900"><span className="size-2.5 rounded-full bg-[#0e1f3a]" />Distribuidora Sul</span>
            <span className="flex items-center gap-1 font-bold text-leaf-500"><TrendingDown className="size-3.5" />+2% · R$ 9,30</span>
          </p>
        </div>
      </Frame>
    </div>
  )
}

/** DRE do mês, comparado com o mês anterior. */
export function DreScreen() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const linhas: [string, string, string, number, string][] = [
    ['Receita', 'R$ 142.300', 'R$ 131.800', 100, 'bg-leaf-500'],
    ['CMV', 'R$ 46.900', 'R$ 45.200', 33, 'bg-gold-500'],
    ['Despesas', 'R$ 58.100', 'R$ 57.400', 41, 'bg-ink-500'],
    ['Resultado', 'R$ 37.300', 'R$ 29.200', 26, 'bg-ink-900'],
  ]
  return (
    <div ref={ref}>
      <Frame path={['Financeiro', 'DRE']}>
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-ink-900">DRE · Dezembro</p>
          <span className="rounded-full bg-leaf-500/15 px-2.5 py-1 text-[11px] font-bold text-leaf-500">Lucro do mês</span>
        </div>
        <div className="mt-3 grid grid-cols-[5.5rem_1fr_5.5rem_5rem] gap-2 text-[10px] font-semibold uppercase tracking-wide text-ink-500">
          <span /><span /><span className="text-right">Dezembro</span><span className="text-right">Novembro</span>
        </div>
        <div className="mt-1 space-y-2 text-sm">
          {linhas.map(([k, v, ant, w, c], i) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr_5.5rem_5rem] items-center gap-2">
              <span className={k === 'Resultado' ? 'font-bold text-ink-900' : 'text-ink-700'}>{k}</span>
              <span className="h-2 overflow-hidden rounded-full bg-paper-2">
                <span className={`block h-full rounded-full ${c}`} style={{ width: inView ? `${w}%` : 0, transition: `width .9s ease ${i * 0.12}s` }} />
              </span>
              <span className="text-right font-semibold tabular-nums text-ink-900">{v}</span>
              <span className="text-right tabular-nums text-ink-500">{ant}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-1.5 rounded-lg bg-leaf-500/10 px-3 py-2 text-xs font-semibold text-leaf-500">
          <TrendingUp className="size-3.5" /> Resultado 28% maior que em novembro
        </p>
      </Frame>
    </div>
  )
}

/** Ponto facial em até 5 tablets, funcionários sem limite. */
export function TabletsScreen() {
  const tablets = [['Entrada principal', 'Agora', true], ['Cozinha', '2 min', true], ['Unidade Centro', '5 min', true], ['Estoque', '12 min', true], ['Unidade Sul', '—', false]] as const
  return (
    <Frame path={['Ponto', 'Terminais']}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-ink-900">Tablets do ponto</p>
        <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-gold-600">5 de 5 · funcionários sem limite</span>
      </div>
      <div className="mt-3 overflow-hidden rounded-xl border border-[#ded3c8] bg-white text-xs">
        {tablets.map(([n, ult, on]) => (
          <div key={n} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-2 border-t border-[#ded3c8] px-3 py-2.5 first:border-t-0">
            <TabletSmartphone className="size-4 text-gold-500" />
            <span className="font-semibold text-ink-900">{n}</span>
            <span className={on ? 'text-leaf-500' : 'text-ink-500'}>{on ? `Última batida: ${ult}` : 'Pronto para ligar'}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/** Auditoria: logins e alterações. */
export function AuditoriaScreen() {
  const log = [['10:42', 'Carla Nunes', 'Alterou o valor', 'Boleto Hortifruti'], ['10:15', 'Bruno Reis', 'Excluiu', 'Lançamento de caixa'], ['09:58', 'Ana Lima', 'Entrou', 'Login'], ['09:31', 'Diego Rocha', 'Criou', 'Solicitação de compra']]
  return (
    <Frame path={['Sistema', 'Auditoria']}>
      <div className="flex items-center gap-2"><Shield className="size-5 text-gold-500" /><div><p className="text-lg font-bold text-ink-950">Auditoria</p><p className="text-[10px] text-ink-500">Logins e alterações registradas no sistema.</p></div></div>
      <div className="mt-3 overflow-hidden rounded-xl border border-[#ded3c8] bg-white text-xs">
        {log.map(([h, q, a, m]) => (
          <div key={h} className="grid grid-cols-[42px_1fr] items-center gap-2 border-t border-[#ded3c8] px-3 py-2.5 first:border-t-0">
            <span className="font-bold tabular-nums text-gold-600">{h}</span>
            <span><b className="text-ink-900">{q}</b> <span className="text-ink-700">· {a} · {m}</span></span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/** Implantação acompanhada + suporte prioritário. */
export function ImplantacaoScreen() {
  const passos = [['Cadastro da empresa e dos usuários', true], ['Tablets do ponto configurados', true], ['Fornecedores e produtos importados', true], ['Equipe treinada nas tarefas', false]] as const
  return (
    <Frame path={['Implantação']}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-ink-900">Implantação acompanhada</p>
        <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-gold-600"><Headset className="size-3.5" />Suporte prioritário</span>
      </div>
      <ul className="mt-3 space-y-2 text-sm">
        {passos.map(([p, ok]) => (
          <li key={p} className="flex items-center gap-2 rounded-xl border border-[#ded3c8] bg-white px-3 py-2.5">
            <CheckCircle2 className={`size-4 ${ok ? 'text-leaf-500' : 'text-ink-300'}`} />
            <span className={ok ? 'font-semibold text-ink-900' : 'text-ink-500'}>{p}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}
