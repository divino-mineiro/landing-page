// Página /demonstracao: as telas do sistema, uma por função, com dados fictícios.
// Os textos seguem o que cada página do ERP faz (descrições tiradas do próprio sistema).
// Menu lateral como o do sistema; no celular, um botão abre o menu.
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { brand } from '../content'
import { Footer } from './Footer'
import { CmvScreen, DashboardScreen, FinanceiroScreen, MotoboysScreen, PontoScreen, TarefasScreen } from './screens'
import { AssistentePainel, BoletoModal, CmvMobile, DespesasFixas, FornecedorProdutos, MensagemMobile, PixModal, SolicitacaoMobile, SolicitacoesMobile } from './screens2'
import { AcessosScreen, AgendaScreen, EscalaScreen, EstoqueScreen, FichaTecnicaScreen, InventarioScreen, MuralScreen, RelatoriosScreen } from './screens3'

type Secao = { id: string; titulo: string; texto: string; telas: ReactNode }
type Grupo = { grupo: string; secoes: Secao[] }

const grupos: Grupo[] = [
  {
    grupo: 'Início',
    secoes: [
      { id: 'visao-geral', titulo: 'Visão geral', texto: 'Pagamentos, boletos, PIX, tarefas e agendas numa tela só, filtrados por hoje, 7 ou 30 dias.', telas: <DashboardScreen /> },
      { id: 'mural', titulo: 'Mural', texto: 'Avisos, novidades e informações para as pessoas certas: para toda a equipe ou só para quem você escolher.', telas: <MuralScreen /> },
    ],
  },
  {
    grupo: 'Ponto',
    secoes: [
      { id: 'ponto', titulo: 'Terminal facial', texto: 'Tela do tablet na entrada e do celular do funcionário. A pessoa olha para a câmera, vira o rosto e o ponto é registrado no nome dela.', telas: <PontoScreen /> },
    ],
  },
  {
    grupo: 'Tickets',
    secoes: [
      { id: 'tarefas', titulo: 'Tarefas e ranking', texto: 'Cada tarefa tem responsável e prazo e passa por Nova tarefa, Em andamento e Concluídas. O Ranking mostra a pontuação conquistada pela conclusão de tarefas.', telas: <TarefasScreen /> },
      { id: 'agenda', titulo: 'Agenda', texto: 'Crie tarefas recorrentes, semanais ou para datas específicas. As recorrentes seguem uma regra única em Dias de recorrência: se o comércio não abre na segunda, nenhuma tarefa recorrente é criada na segunda.', telas: <AgendaScreen /> },
    ],
  },
  {
    grupo: 'Colaboradores',
    secoes: [
      { id: 'escala', titulo: 'Calendário de escala', texto: 'Quadro de folgas, presenças, faltas, extras, banco de horas e feriados da equipe. Os feriados nacionais entram sozinhos; os da sua cidade ou estado você marca.', telas: <EscalaScreen /> },
      { id: 'ficha', titulo: 'Ficha técnica', texto: 'Instruções para as atividades da operação, com título, descrição e anexos (documentos, imagens e vídeos). A ficha é vinculada à tarefa, e quem vai fazer abre o guia direto nela.', telas: <FichaTecnicaScreen /> },
    ],
  },
  {
    grupo: 'Freelancers',
    secoes: [
      { id: 'freelancers', titulo: 'Motoboys e diaristas', texto: 'Nos motoboys, a diária cadastrada é somada aos fretes dos dias trabalhados. Nos diaristas, uma escala para cada data, com o pagamento de cada um.', telas: <MotoboysScreen /> },
    ],
  },
  {
    grupo: 'P2P',
    secoes: [
      { id: 'fornecedores', titulo: 'Fornecedores', texto: 'Cadastros, produtos vinculados e compras do mês.', telas: <div className="mx-auto max-w-3xl"><FornecedorProdutos /></div> },
      {
        id: 'compras', titulo: 'Solicitações e compras', texto: 'Crie a solicitação com o fornecedor, os produtos e a quantidade. Ela fica pronta na lista e, no botão do WhatsApp, a mensagem já sai escrita para você enviar ao fornecedor.',
        telas: <div className="flex flex-wrap justify-center gap-8"><SolicitacaoMobile /><SolicitacoesMobile /><MensagemMobile /></div>,
      },
      {
        id: 'cmv', titulo: 'CMV', texto: 'Lance a nota por XML, foto ou PDF e acompanhe a evolução mensal dos preços por fornecedor, produto e marca.',
        telas: <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]"><CmvScreen /><div className="flex justify-center"><CmvMobile /></div></div>,
      },
    ],
  },
  {
    grupo: 'Financeiro',
    secoes: [
      {
        id: 'financeiro', titulo: 'Boletos, PIX e contas', texto: 'Boletos com vencimentos e pagamentos, PIX pendentes, vencidos e pagos, despesas fixas e o DRE gerencial por competência.',
        telas: <div className="space-y-8"><FinanceiroScreen /><div className="grid items-start gap-6 xl:grid-cols-3"><PixModal /><BoletoModal /><DespesasFixas /></div></div>,
      },
    ],
  },
  {
    grupo: 'Controle de Estoque',
    secoes: [
      { id: 'estoque', titulo: 'Estoque e inventário', texto: 'No Estoque, a quantidade atual dos produtos cadastrados nos fornecedores. No Inventário, os bens da empresa, como maquininhas e equipamentos, com marca, quantidade e etiquetas.', telas: <div className="space-y-6"><EstoqueScreen /><InventarioScreen /></div> },
    ],
  },
  {
    grupo: 'Sistema',
    secoes: [
      { id: 'relatorios', titulo: 'Relatórios', texto: 'Consulte o histórico salvo no sistema por assunto e período, e baixe em Excel ou salve em PDF.', telas: <RelatoriosScreen /> },
      { id: 'acessos', titulo: 'Grupos e auditoria', texto: 'Nos Grupos, você define os módulos, a criação de tarefas e o acesso aos colaboradores. Na Auditoria, acompanha os logins e as alterações registradas no sistema.', telas: <AcessosScreen /> },
      { id: 'assistente', titulo: 'Assistente', texto: 'Um assistente guiado: a pessoa escolhe a área do sistema e ele ajuda com a dúvida.', telas: <div className="flex justify-center"><AssistentePainel /></div> },
    ],
  },
]
const todas = grupos.flatMap((g) => g.secoes)

function MenuLateral({ ativo, aoEscolher }: { ativo: string; aoEscolher?: () => void }) {
  return (
    <nav aria-label="Funções do sistema" className="flex h-full flex-col">
      <a href="/" className="flex items-center gap-2.5 px-5 py-5">
        <img src="/divino-panela-laranja.png" alt="" width="40" height="40" className="size-10 object-contain" />
        <span className="leading-tight"><b className="block text-white">{brand.name}</b><small className="text-[11px] text-white/60">Demonstração</small></span>
      </a>
      <div className="scroll-escuro flex-1 space-y-4 overflow-y-auto pr-1.5 pl-3 pb-6">
        {grupos.map((g) => (
          <div key={g.grupo}>
            <p className="px-3 pb-1 text-[11px] font-bold tracking-wide text-white/45 uppercase">{g.grupo}</p>
            {g.secoes.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={aoEscolher}
                className={`block rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${ativo === s.id ? 'bg-gold-500 text-white shadow-[0_8px_18px_-8px_rgba(218,97,22,.9)]' : 'text-white/85 hover:bg-white/10'}`}>
                {s.titulo}
              </a>
            ))}
          </div>
        ))}
      </div>
      <a href="/" className="mx-3 mb-4 flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10"><ArrowLeft size={16} /> Voltar ao site</a>
    </nav>
  )
}

export function Demonstracao() {
  const [ativo, setAtivo] = useState(todas[0].id)
  const [aberto, setAberto] = useState(false)
  useEffect(() => { document.title = 'Todas as telas — ERP Divino' }, [])
  // Destaca no menu a seção que está na tela: a última cujo topo já passou do alto da página.
  useEffect(() => {
    let quadro = 0
    const ver = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        let atual = todas[0].id
        for (const s of todas) { const el = document.getElementById(s.id); if (el && el.getBoundingClientRect().top <= 140) atual = s.id }
        setAtivo(atual)
      })
    }
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => { window.removeEventListener('scroll', ver); cancelAnimationFrame(quadro) }
  }, [])
  useEffect(() => { document.body.style.overflow = aberto ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [aberto])

  return (
    <div className="lp min-h-screen bg-[#fff8f2]">
      {/* Menu lateral fixo (computador) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink-900 lg:block">
        <MenuLateral ativo={ativo} />
      </aside>

      {/* Barra de cima + menu em gaveta (celular) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-ink-900/10 bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <button type="button" onClick={() => setAberto(true)} aria-label="Abrir menu" aria-expanded={aberto} className="grid size-10 place-items-center rounded-xl bg-ink-900 text-white"><Menu className="size-5" /></button>
        <span className="text-sm font-bold text-ink-900">{todas.find((s) => s.id === ativo)?.titulo}</span>
        <a href="/" aria-label="Voltar ao site" className="grid size-10 place-items-center rounded-xl text-ink-700"><ArrowLeft className="size-5" /></a>
      </header>
      {aberto && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-ink-950/50" aria-label="Fechar menu" onClick={() => setAberto(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] bg-ink-900 shadow-2xl">
            <button type="button" onClick={() => setAberto(false)} aria-label="Fechar menu" className="absolute top-4 right-3 grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/10"><X className="size-5" /></button>
            <MenuLateral ativo={ativo} aoEscolher={() => setAberto(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <main>
          <div className="mx-auto max-w-5xl px-5 pt-12 pb-4 lg:pt-16">
            <p className="text-sm font-bold text-gold-500">Demonstração</p>
            <h1 className="lp-h mt-2 text-3xl leading-tight text-balance grad-text sm:text-5xl">Todas as telas do {brand.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-700">Cada função do sistema, como ela aparece no dia a dia. Os nomes, produtos e valores são fictícios.</p>
          </div>

          {todas.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-16 py-12 lg:scroll-mt-4 ${i % 2 ? 'bg-white' : ''}`}>
              <div className="mx-auto max-w-5xl px-5">
                <div className="max-w-2xl">
                  <p className="text-sm font-bold text-gold-500">{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="lp-h mt-1 text-2xl text-ink-900 sm:text-3xl">{s.titulo}</h2>
                  <p className="mt-2 text-lg leading-relaxed text-ink-700">{s.texto}</p>
                </div>
                <div className="mt-8">{s.telas}</div>
              </div>
            </section>
          ))}

          <div className="mx-auto max-w-3xl px-5 py-16 text-center">
            <h2 className="lp-h text-2xl text-ink-900 sm:text-3xl">Quer ver com a rotina da sua empresa?</h2>
            <p className="mt-3 text-lg text-ink-700">No plano Customer você escolhe só as funções que usa.</p>
            <a href="/#contato" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-500 px-8 text-sm font-bold tracking-wide text-white shadow-[0_12px_24px_-10px_rgba(218,97,22,.8)] hover:bg-[#c55713]">
              Falar com a equipe <ArrowRight className="size-4" />
            </a>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
