// Landing de VENDA do plano Max (rota /max). Mesmo modelo da /pro.
// Tudo aqui sai do plano Max em content.ts e do cadastro do plano na API (V58):
// R$ 297/mês, até 25 usuários, usuário extra R$ 20, ponto facial em até 5 tablets,
// funcionários no ponto sem limite, CMV completo, DRE, auditoria, suporte prioritário
// e implantação acompanhada. O Max não tem promoção de 1º mês.
import { planos } from '../content'

const max = planos.find((p) => p.id === 'max')!
const basico = planos.find((p) => p.id === 'basico')!
const pro = planos.find((p) => p.id === 'profissional')!

export const oferta = {
  plano: max.nome,
  preco: max.preco!,
  usuarios: max.usuarios,
  extra: max.extra,
  porPessoa: Math.round(Number(max.preco) / 25), // R$ 297 ÷ 25 usuários
}

export const hero = {
  selo: 'O plano mais completo do ERP Divino',
  titulo: 'Saiba quanto a sua empresa lucra, e por que.',
  texto:
    'Evolução dos preços de cada fornecedor, o lucro ou prejuízo do mês, ponto facial em até 5 tablets e o registro de quem mexeu em quê. Tudo num lugar só, para até 25 pessoas.',
}

export const dores = [
  { dor: 'Lucro só no fim do ano', custo: 'Você descobre que o mês deu prejuízo quando já não dá para corrigir.' },
  { dor: 'Preço subindo aos poucos', custo: 'Cada fornecedor aumenta um pouco, e ninguém vê o total saindo da margem.' },
  { dor: 'Uma unidade, um tablet só', custo: 'Fila na entrada e equipe que não consegue bater o ponto na hora.' },
  { dor: 'Alteração sem dono', custo: 'Alguém mudou um valor ou apagou um lançamento, e ninguém sabe quem foi.' },
  { dor: 'Sistema novo largado no canto', custo: 'Sem ajuda para começar, a equipe volta para o caderno.' },
]

export type Bloco = {
  id: string
  kicker: string
  titulo: string
  texto: string
  itens: string[]
  tela: 'cmv' | 'dre' | 'ponto' | 'auditoria' | 'implantacao'
}

export const blocos: Bloco[] = [
  {
    id: 'cmv', kicker: 'CMV completo', tela: 'cmv',
    titulo: 'Veja o preço de cada produto subindo, fornecedor por fornecedor.',
    texto: 'Cada nota lançada vira histórico. O CMV mostra como o preço de cada item mudou ao longo dos meses e quem vende mais barato.',
    itens: [
      'Evolução dos preços por fornecedor, produto e marca',
      'Quanto cada produto subiu ou caiu no período',
      'Comparação do mesmo item entre fornecedores',
      'Notas por XML, foto ou PDF, com os preços atualizados',
    ],
  },
  {
    id: 'dre', kicker: 'DRE', tela: 'dre',
    titulo: 'O lucro ou prejuízo do mês, sem esperar o contador.',
    texto: 'O DRE junta receitas, compras e despesas do mês e mostra o resultado. Compare um mês com o outro e veja onde o dinheiro foi.',
    itens: [
      'Receita, CMV, despesas e resultado do mês',
      'Comparação entre meses',
      'Boletos, PIX e contas fixas entram no cálculo',
      'Relatórios em Excel e PDF',
    ],
  },
  {
    id: 'ponto', kicker: 'Ponto facial', tela: 'ponto',
    titulo: 'Ponto pelo rosto em até 5 tablets, sem limite de funcionários.',
    texto: 'Coloque um tablet em cada entrada ou unidade. A pessoa olha de frente, vira o rosto e o sistema registra a batida.',
    itens: [
      'Até 5 tablets com o terminal de ponto',
      'Funcionários no ponto sem limite',
      'Prova de vida em dois passos: foto impressa ou na tela não passa',
      'Apuração com faltas, atrasos e saldo',
    ],
  },
  {
    id: 'auditoria', kicker: 'Auditoria', tela: 'auditoria',
    titulo: 'Quem fez o quê, e quando.',
    texto: 'A auditoria registra os logins e as alterações feitas no sistema. Se um valor mudou, você sabe quem mudou e a que horas.',
    itens: [
      'Registro de logins e alterações',
      'Grupos de acesso: cada pessoa vê só o que pode',
      'Até 25 usuários no plano',
      `Usuário extra por R$ 20 por mês`,
    ],
  },
  {
    id: 'implantacao', kicker: 'Implantação e suporte', tela: 'implantacao',
    titulo: 'A gente coloca o sistema para rodar com você.',
    texto: 'No Max, a implantação é acompanhada: a nossa equipe ajuda a cadastrar e a colocar a sua equipe para usar. E o seu atendimento tem prioridade.',
    itens: [
      'Implantação acompanhada pela nossa equipe',
      'Suporte prioritário',
      'Tarefas com foto, escala, motoboys e estoque',
      'Tudo do Profissional incluso',
    ],
  },
]

// Tudo que vem, numa lista só (Básico + Profissional + Max), sem itens repetidos.
// O Max troca o ponto facial de 1 tablet pelo de até 5 tablets e o suporte pelo prioritário.
const tira = (i: string) => i.startsWith('Ponto facial') || i.startsWith('Suporte') || i === 'Relatórios básicos' || i.startsWith('CMV:')
export const tudo = [
  ...basico.inclui.filter((i) => !tira(i)),
  ...pro.inclui.filter((i) => !tira(i)),
  ...max.inclui,
]

export const comparacao = {
  colunas: ['Caderno, planilha e WhatsApp', 'Com o ERP Divino Max'],
  linhas: [
    'Lucro ou prejuízo de cada mês',
    'Evolução do preço de cada fornecedor',
    'Ponto pelo rosto em várias entradas',
    'Saber quem alterou cada lançamento',
    'Ajuda para colocar a equipe para usar',
    'Cada pessoa vê só o que pode',
    'Tudo no celular da equipe',
  ],
}

export const passos = [
  { titulo: 'Comece o teste grátis', texto: `Cadastre a empresa e o cartão. Nada é cobrado nos 7 primeiros dias; a mensalidade de R$ ${oferta.preco} cai no 8º dia.` },
  { titulo: 'Receba o seu acesso', texto: 'O convite para criar a sua conta chega no seu e-mail na hora, com o Max completo liberado.' },
  { titulo: 'Implantação com a gente', texto: 'A nossa equipe acompanha a implantação: cadastros, tablets do ponto e a equipe usando.' },
]

export const duvidas = [
  { q: 'Como funciona o teste grátis?', a: `São 7 dias com tudo do Max liberado. O cartão é validado no cadastro e a primeira mensalidade de R$ ${oferta.preco} só é cobrada no 8º dia. Para cancelar antes disso, fale com a gente e nada é cobrado. É um teste por empresa (CPF/CNPJ) e por e-mail.` },
  { q: 'Quanto custa?', a: `R$ ${oferta.preco} por mês, com ${max.usuarios.toLowerCase()}. Cada usuário a mais custa R$ 20 por mês.` },
  { q: 'Quantos tablets de ponto posso usar?', a: 'Até 5 tablets com o terminal de ponto facial, e sem limite de funcionários no ponto.' },
  { q: 'O que é o DRE?', a: 'É o resumo do mês: quanto entrou, quanto foi gasto em compras e despesas e qual foi o resultado. Ele é gerencial, feito com o que você lança no sistema, e não substitui a contabilidade oficial.' },
  { q: 'Como funciona a implantação acompanhada?', a: 'Depois da compra, a nossa equipe entra em contato e ajuda a fazer os cadastros, configurar os tablets do ponto e colocar a equipe para usar.' },
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera em cada entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML, PDF ou foto) para controlar os preços. A emissão continua no sistema que você já usa.' },
]
