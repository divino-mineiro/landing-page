// Funções que o cliente liga e desliga em /montar-plano (plano Customer).
// Os códigos e os nomes são os mesmos das "Abas liberadas" do painel (Modulos.TODOS, na API):
// se uma aba entrar ou sair de lá, mude aqui também.

export type Funcao = { codigo: string; nome: string; texto: string }
export type Grupo = { titulo: string; funcoes: Funcao[] }

export const grupos: Grupo[] = [
  {
    titulo: 'Dia a dia da empresa',
    funcoes: [
      { codigo: 'DASHBOARD', nome: 'Visão geral', texto: 'Painel inicial com gráficos' },
      { codigo: 'MURAL', nome: 'Mural', texto: 'Recados para a equipe' },
      { codigo: 'TAREFAS', nome: 'Tarefas', texto: 'Tickets do pendente ao finalizado' },
      { codigo: 'AGENDA', nome: 'Agenda', texto: 'Tarefas que se repetem sozinhas' },
      { codigo: 'ZONA_TAREFAS', nome: 'Zona de tarefas', texto: 'Tarefas abertas para a equipe aceitar' },
      { codigo: 'RANKING', nome: 'Ranking', texto: 'Pontos da equipe pelas tarefas' },
    ],
  },
  {
    titulo: 'Equipe',
    funcoes: [
      { codigo: 'PONTO', nome: 'Ponto', texto: 'Registro de ponto com o rosto' },
      { codigo: 'COLABORADORES', nome: 'Colaboradores', texto: 'A equipe e as tarefas de cada um' },
      { codigo: 'CALENDARIO_ESCALA', nome: 'Calendário de escala', texto: 'Folgas, feriados e banco de horas' },
      { codigo: 'MOTOBOYS', nome: 'Motoboys', texto: 'Jornadas e fechamento da semana' },
      { codigo: 'DIARISTAS', nome: 'Diaristas', texto: 'Escala e pagamento de diaristas' },
    ],
  },
  {
    titulo: 'Compras e estoque',
    funcoes: [
      { codigo: 'FORNECEDORES', nome: 'Fornecedores', texto: 'Fornecedores e seus produtos' },
      { codigo: 'PRESTADORES_SERVICOS', nome: 'Prestadores de serviços', texto: 'Cadastro de prestadores' },
      { codigo: 'SOLICITACOES', nome: 'Solicitações e compras', texto: 'Pedidos com aprovação' },
      { codigo: 'CMV', nome: 'CMV', texto: 'Custo e preço das mercadorias' },
      { codigo: 'MARCAS', nome: 'Marcas', texto: 'Marcas dos produtos' },
      { codigo: 'ESTOQUE', nome: 'Estoque', texto: 'Saldo dos produtos' },
      { codigo: 'INVENTARIO', nome: 'Inventário', texto: 'Contagens de estoque' },
      { codigo: 'FICHA_TECNICA', nome: 'Ficha técnica', texto: 'Fichas de preparo com anexos' },
    ],
  },
  {
    titulo: 'Contas e financeiro',
    funcoes: [
      { codigo: 'CONTAS', nome: 'Boletos', texto: 'Contas a pagar, com leitura por foto' },
      { codigo: 'PIX', nome: 'PIX', texto: 'Controle dos pagamentos via PIX' },
      { codigo: 'DESPESAS_FIXAS', nome: 'Despesas fixas', texto: 'Contas que se repetem' },
      { codigo: 'FINANCEIRO', nome: 'Financeiro e DRE', texto: 'Extratos e resultado do mês' },
      { codigo: 'USO_PESSOAL', nome: 'Uso pessoal', texto: 'Receitas e despesas pessoais' },
    ],
  },
  {
    titulo: 'Gestão do sistema',
    funcoes: [
      { codigo: 'RELATORIOS', nome: 'Relatórios', texto: 'Relatórios das áreas que você usa' },
      { codigo: 'USUARIOS', nome: 'Usuários', texto: 'Quem entra no sistema' },
      { codigo: 'GRUPOS', nome: 'Grupos e perfis', texto: 'O que cada pessoa pode ver e editar' },
      { codigo: 'AUDITORIA', nome: 'Auditoria', texto: 'Histórico de quem fez o quê' },
      { codigo: 'CONFIGURACOES', nome: 'Configurações', texto: 'Dados e ajustes da empresa' },
      { codigo: 'ASSISTENTE', nome: 'Chatbot (assistente)', texto: 'Ajuda guiada dentro do sistema' },
    ],
  },
]

// Serviços que só o Customer tem. Não são abas do sistema (não existem na API): quem entrega é a equipe.
// Não repita aqui o que o Max já inclui (suporte prioritário e implantação acompanhada).
export const exclusivos: Funcao[] = [
  { codigo: 'VIP_SUPORTE', nome: 'Suporte VIP', texto: 'Uma pessoa da equipe dedicada à sua empresa' },
  { codigo: 'VIP_TREINAMENTO', nome: 'Treinamento da equipe', texto: 'Aula ao vivo para quem vai usar o sistema' },
  { codigo: 'VIP_CADASTRO', nome: 'Cadastro inicial feito por nós', texto: 'Você manda as listas e a gente cadastra' },
  { codigo: 'VIP_REUNIAO', nome: 'Reunião mensal', texto: 'Uma conversa por mês para rever o uso do sistema' },
  { codigo: 'VIP_FUNCAO', nome: 'Função sob medida', texto: 'Algo feito só para a sua empresa, após análise' },
  { codigo: 'VIP_RELATORIO', nome: 'Relatório personalizado', texto: 'Um relatório com os números que você escolher' },
]

export const funcoes = grupos.flatMap((g) => g.funcoes)
const TODAS = funcoes.map((f) => f.codigo)

const CHAVE = 'divino-meu-plano-v1'

/** Plano salvo neste navegador (null = ainda não salvou). Ignora códigos que não existem mais. */
export function lerPlano(): string[] | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
    if (!Array.isArray(v)) return null
    const funcoesSalvas = TODAS.filter((c) => v.includes(c))
    if (!funcoesSalvas.length) return null
    return [...funcoesSalvas, ...exclusivos.map((e) => e.codigo).filter((c) => v.includes(c))]
  } catch {
    return null
  }
}

/** Devolve false quando o navegador não deixa guardar (o plano vale só nesta visita). */
export function salvarPlano(codigos: string[]): boolean {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(codigos))
    return true
  } catch {
    return false
  }
}
