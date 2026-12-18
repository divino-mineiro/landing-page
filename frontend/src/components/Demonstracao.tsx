// Página /demonstracao: todas as telas do sistema, uma por função, com dados fictícios.
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { brand } from '../content'
import { Footer } from './Footer'
import { Logo } from './Header'
import { CmvScreen, DashboardScreen, FinanceiroScreen, MotoboysScreen, PontoScreen, TarefasScreen } from './screens'
import { AssistentePainel, BoletoModal, CmvMobile, DespesasFixas, FornecedorProdutos, MensagemMobile, PixModal, SolicitacaoMobile, SolicitacoesMobile } from './screens2'
import { AcessosScreen, AgendaScreen, EscalaScreen, EstoqueScreen, FichaTecnicaScreen, InventarioScreen, MuralScreen, RelatoriosScreen } from './screens3'

type Secao = { id: string; titulo: string; texto: string; telas: ReactNode }

const secoes: Secao[] = [
  { id: 'visao-geral', titulo: 'Visão geral', texto: 'Pagamentos, boletos, PIX, tarefas e agendas numa tela só, filtrados por hoje, 7 ou 30 dias.', telas: <DashboardScreen /> },
  { id: 'ponto', titulo: 'Ponto pelo rosto', texto: 'O funcionário olha para o tablet da entrada, vira o rosto e o ponto é registrado no nome dele. Faltas, atrasos e saldo saem calculados.', telas: <PontoScreen /> },
  { id: 'tarefas', titulo: 'Tarefas e ranking', texto: 'Cada tarefa tem responsável, prazo e foto de conclusão. Quem cumpre ganha pontos no ranking da equipe.', telas: <TarefasScreen /> },
  { id: 'agenda', titulo: 'Agenda', texto: 'Marque os dias da semana e as tarefas repetidas nascem sozinhas, sem ninguém precisar lembrar.', telas: <AgendaScreen /> },
  { id: 'escala', titulo: 'Calendário de escala', texto: 'Quem trabalha em cada turno e quem está de folga, semana a semana.', telas: <EscalaScreen /> },
  { id: 'mural', titulo: 'Mural de avisos', texto: 'Os recados da gerência num lugar que toda a equipe vê, com aviso fixado no topo.', telas: <MuralScreen /> },
  {
    id: 'compras', titulo: 'Solicitações e compras', texto: 'A equipe pede pelo celular, o pedido sai pronto no WhatsApp do fornecedor e você acompanha o status.',
    telas: <div className="flex flex-wrap justify-center gap-8"><SolicitacaoMobile /><MensagemMobile /><SolicitacoesMobile /></div>,
  },
  { id: 'fornecedores', titulo: 'Fornecedores', texto: 'Cada fornecedor com os seus produtos, preços e o que você comprou no mês.', telas: <div className="mx-auto max-w-3xl"><FornecedorProdutos /></div> },
  {
    id: 'cmv', titulo: 'CMV e preços', texto: 'Lance a nota por foto, XML ou PDF e veja na hora o que subiu ou baixou em cada fornecedor.',
    telas: <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]"><CmvScreen /><div className="flex justify-center"><CmvMobile /></div></div>,
  },
  { id: 'estoque', titulo: 'Estoque e inventário', texto: 'Quantidade de cada produto com foto, e a contagem do inventário comparada com o sistema.', telas: <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]"><EstoqueScreen /><InventarioScreen /></div> },
  { id: 'ficha', titulo: 'Ficha técnica', texto: 'O custo de cada produto montado a partir dos ingredientes, com a margem sobre o preço de venda.', telas: <div className="mx-auto max-w-3xl"><FichaTecnicaScreen /></div> },
  {
    id: 'financeiro', titulo: 'Boletos, PIX e contas', texto: 'Boleto lido por foto ou PDF, PIX com QR Code, aviso do que vence em 24 h e as despesas fixas do mês.',
    telas: <div className="space-y-8"><FinanceiroScreen /><div className="grid items-start gap-6 lg:grid-cols-3"><PixModal /><BoletoModal /><DespesasFixas /></div></div>,
  },
  { id: 'freelancers', titulo: 'Motoboys e diaristas', texto: 'Diárias, fretes e a escala de cada dia, com o pagamento de cada um marcado.', telas: <MotoboysScreen /> },
  { id: 'relatorios', titulo: 'Relatórios', texto: 'O histórico de cada área por período, pronto para baixar em Excel ou salvar em PDF.', telas: <RelatoriosScreen /> },
  { id: 'assistente', titulo: 'Assistente', texto: 'Um assistente guiado que explica cada tela, mostra os números que a pessoa pode ver e leva até a página certa.', telas: <div className="flex justify-center"><AssistentePainel /></div> },
  { id: 'acessos', titulo: 'Acessos e auditoria', texto: 'Cada grupo vê só o que pode ver, e fica registrado quem fez o quê e quando.', telas: <AcessosScreen /> },
]

export function Demonstracao() {
  useEffect(() => { document.title = 'Todas as telas — ERP Divino' }, [])
  return (
    <div className="lp flex min-h-screen flex-col bg-[#fff8f2]">
      <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          <a href="/" className="flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-gold-600"><ArrowLeft size={16} /> Voltar ao site</a>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 pb-3" aria-label="Funções">
          {secoes.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-gold-600 ring-1 ring-orange-200 hover:bg-orange-100">{s.titulo}</a>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 pt-14 pb-6 text-center">
          <p className="text-sm font-bold text-gold-500">Demonstração</p>
          <h1 className="lp-h mt-2 text-3xl leading-tight text-balance grad-text sm:text-5xl">Todas as telas do {brand.name}</h1>
          <p className="mt-4 text-lg text-ink-700">Cada função do sistema, como ela aparece no dia a dia. Os nomes, produtos e valores são fictícios.</p>
        </div>

        {secoes.map((s, i) => (
          <section key={s.id} id={s.id} className={`scroll-mt-32 py-14 ${i % 2 ? 'bg-white' : ''}`}>
            <div className="mx-auto max-w-6xl px-5">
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
  )
}
