// Funções que o cliente liga e desliga em /montar-plano (plano Customer).
// Os códigos e os nomes são os mesmos das "Abas liberadas" do painel (Modulos.TODOS, na API):
// se uma aba entrar ou sair de lá, mude aqui também.

/**
 * preco: valor por mês, em reais (os mesmos da tabela customer_precos da API, que é quem calcula a cobrança). Leve até R$ 5, médio até R$ 15, pesado acima disso.
 * Exclusivos do Customer são os mais pesados; unico = pagamento uma vez; sobConsulta = orçamento à parte.
 */
export type Funcao = { codigo: string; nome: string; texto: string; preco: number; unico?: boolean; sobConsulta?: boolean }
export type Grupo = { titulo: string; funcoes: Funcao[] }

export const grupos: Grupo[] = [
  {
    titulo: 'Dia a dia da empresa',
    funcoes: [
      { codigo: 'DASHBOARD', nome: 'Visão geral', texto: 'Painel inicial com gráficos', preco: 5 },
      { codigo: 'MURAL', nome: 'Mural', texto: 'Recados para a equipe', preco: 3 },
      { codigo: 'TAREFAS', nome: 'Tarefas', texto: 'Tickets do pendente ao finalizado', preco: 14 },
      { codigo: 'AGENDA', nome: 'Agenda', texto: 'Tarefas que se repetem sozinhas', preco: 8 },
      { codigo: 'ZONA_TAREFAS', nome: 'Zona de tarefas', texto: 'Tarefas abertas para a equipe aceitar', preco: 8 },
      { codigo: 'RANKING', nome: 'Ranking', texto: 'Pontos da equipe pelas tarefas', preco: 6 },
    ],
  },
  {
    titulo: 'Equipe',
    funcoes: [
      { codigo: 'PONTO', nome: 'Ponto', texto: 'Registro de ponto com o rosto', preco: 38 },
      { codigo: 'COLABORADORES', nome: 'Colaboradores', texto: 'A equipe e as tarefas de cada um', preco: 8 },
      { codigo: 'CALENDARIO_ESCALA', nome: 'Calendário de escala', texto: 'Folgas, feriados e banco de horas', preco: 10 },
      { codigo: 'MOTOBOYS', nome: 'Motoboys', texto: 'Jornadas e fechamento da semana', preco: 12 },
      { codigo: 'DIARISTAS', nome: 'Diaristas', texto: 'Escala e pagamento de diaristas', preco: 8 },
    ],
  },
  {
    titulo: 'Compras e estoque',
    funcoes: [
      { codigo: 'FORNECEDORES', nome: 'Fornecedores', texto: 'Fornecedores e seus produtos', preco: 7 },
      { codigo: 'PRESTADORES_SERVICOS', nome: 'Prestadores de serviços', texto: 'Cadastro de prestadores', preco: 3 },
      { codigo: 'SOLICITACOES', nome: 'Solicitações e compras', texto: 'Pedidos com aprovação', preco: 7 },
      { codigo: 'CMV', nome: 'CMV', texto: 'Custo e preço das mercadorias', preco: 12 },
      { codigo: 'MARCAS', nome: 'Marcas', texto: 'Marcas dos produtos', preco: 3 },
      { codigo: 'ESTOQUE', nome: 'Estoque', texto: 'Saldo dos produtos', preco: 11 },
      { codigo: 'INVENTARIO', nome: 'Inventário', texto: 'Contagens de estoque', preco: 10 },
      { codigo: 'FICHA_TECNICA', nome: 'Ficha técnica', texto: 'Fichas de preparo com anexos', preco: 10 },
    ],
  },
  {
    titulo: 'Contas e financeiro',
    funcoes: [
      { codigo: 'CONTAS', nome: 'Boletos', texto: 'Contas a pagar, com leitura por foto', preco: 10 },
      { codigo: 'PIX', nome: 'PIX', texto: 'Controle dos pagamentos via PIX', preco: 6 },
      { codigo: 'DESPESAS_FIXAS', nome: 'Despesas fixas', texto: 'Contas que se repetem', preco: 3 },
      { codigo: 'FINANCEIRO', nome: 'Financeiro e DRE', texto: 'Extratos e resultado do mês', preco: 32 },
      { codigo: 'USO_PESSOAL', nome: 'Uso pessoal', texto: 'Receitas e despesas pessoais', preco: 6 },
    ],
  },
  {
    titulo: 'Gestão do sistema',
    funcoes: [
      { codigo: 'RELATORIOS', nome: 'Relatórios', texto: 'Relatórios das áreas que você usa', preco: 7 },
      { codigo: 'USUARIOS_25', nome: 'Até 25 usuários', texto: 'Mais 20 usuários além dos 5 grátis', preco: 79 },
      { codigo: 'USUARIOS_50', nome: 'Até 50 usuários', texto: 'Mais 45 usuários além dos 5 grátis', preco: 149 },
      { codigo: 'GRUPOS', nome: 'Grupos e perfis', texto: 'O que cada pessoa pode ver e editar', preco: 4 },
      { codigo: 'AUDITORIA', nome: 'Auditoria', texto: 'Histórico de quem fez o quê', preco: 22 },
      { codigo: 'CONFIGURACOES', nome: 'Configurações', texto: 'Dados e ajustes da empresa', preco: 3 },
      { codigo: 'ASSISTENTE', nome: 'Chatbot (assistente)', texto: 'Ajuda guiada dentro do sistema', preco: 10 },
    ],
  },
]

// Serviços que só o Customer tem. Não são abas do sistema (não existem na API): quem entrega é a equipe.
// Não repita aqui o que o Max já inclui (suporte prioritário e implantação acompanhada).
export const exclusivos: Funcao[] = [
  { codigo: 'VIP_SUPORTE', nome: 'Suporte VIP', texto: 'Uma pessoa da equipe dedicada à sua empresa', preco: 149 },
  { codigo: 'VIP_TREINAMENTO', nome: 'Treinamento da equipe', texto: 'Aula ao vivo para quem vai usar o sistema', preco: 249, unico: true },
  { codigo: 'VIP_CADASTRO', nome: 'Cadastro inicial feito por nós', texto: 'Você manda as listas e a gente cadastra', preco: 349, unico: true },
  { codigo: 'VIP_REUNIAO', nome: 'Reunião mensal', texto: 'Uma conversa por mês para rever o uso do sistema', preco: 79 },
  { codigo: 'VIP_FUNCAO', nome: 'Função sob medida', texto: 'Algo feito só para a sua empresa, após análise', preco: 0, sobConsulta: true },
  { codigo: 'VIP_RELATORIO', nome: 'Relatório personalizado', texto: 'Um relatório com os números que você escolher', preco: 69 },
]

export const funcoes = grupos.flatMap((g) => g.funcoes)

/** Todo Customer já vem com 5 usuários grátis e a aba Usuários. Pacotes (escolhe um): até 25 ou até 50 usuários. */
export const USUARIOS_GRATIS = 5
export const PACOTES_USUARIOS = ['USUARIOS_25', 'USUARIOS_50']
export const ehPacote = (codigo: string) => PACOTES_USUARIOS.includes(codigo)
/** Funções do sistema (sem os pacotes de usuários): é o que conta em "N funções" e em "Marcar todas". */
export const funcoesSistema = funcoes.filter((f) => !ehPacote(f.codigo))

/** Valor fixo do Customer por mês (acesso, segurança, backup e 5 usuários). */
export const BASE_MENSAL = 35

export type Peso = 'Leve' | 'Médio' | 'Pesado' | 'Exclusivo' | 'Usuários'
export const pesoDe = (f: Funcao): Peso => (ehPacote(f.codigo) ? 'Usuários' : f.codigo.startsWith('VIP_') ? 'Exclusivo' : f.preco <= 5 ? 'Leve' : f.preco <= 15 ? 'Médio' : 'Pesado')

/** Totais do plano montado: por mês (base + funções + exclusivos mensais) e uma vez só. */
export function totais(escolhidas: Funcao[]) {
  const mensal = BASE_MENSAL + escolhidas.filter((f) => !f.unico && !f.sobConsulta).reduce((s, f) => s + f.preco, 0)
  const unico = escolhidas.filter((f) => f.unico).reduce((s, f) => s + f.preco, 0)
  const consulta = escolhidas.some((f) => f.sobConsulta)
  return { mensal, unico, consulta }
}

export const reais = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
/** "+R$ 12/mês", "R$ 349 uma vez" ou "sob orçamento". */
export const etiquetaPreco = (f: Funcao) => (f.sobConsulta ? 'sob orçamento' : f.unico ? `R$ ${f.preco} uma vez` : `+R$ ${f.preco}/mês`)
const TODAS = funcoes.map((f) => f.codigo)

const CHAVE = 'divino-meu-plano-v1'

/** Plano salvo neste navegador (null = ainda não salvou). Ignora códigos que não existem mais. */
export function lerPlano(): string[] | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
    if (!Array.isArray(v)) return null
    const funcoesSalvas = TODAS.filter((c) => v.includes(c) && !ehPacote(c))
    if (!funcoesSalvas.length) return null
    const pacote = PACOTES_USUARIOS.find((c) => v.includes(c))
    return [...funcoesSalvas, ...(pacote ? [pacote] : []), ...exclusivos.map((e) => e.codigo).filter((c) => v.includes(c))]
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
