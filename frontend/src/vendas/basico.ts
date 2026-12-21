// Landing de VENDA do plano Básico (rota /basico).
// Conteúdo do briefing "Plano Básico — briefing para a landing page de venda" (21/12/2026).
// Só o que o Básico libera de verdade (14 abas). Sem "teste grátis": a compra é direta.
import { planos } from '../content'

const basico = planos.find((p) => p.id === 'basico')!
const pro = planos.find((p) => p.id === 'profissional')!

export const oferta = {
  plano: basico.nome, // "Básico": igual ao e-mail e ao painel
  preco: basico.preco!, // 97
  usuarios: 5,
  extra: 30,
  proPreco: pro.preco!, // 197
  proUsuarios: 15,
}

export const hero = {
  selo: `R$ ${oferta.preco} por mês, sem fidelidade`,
  titulo: 'O financeiro da sua empresa fora do caderno.',
  texto: `Boletos, Pix, compras e fornecedores num lugar só, para até ${oferta.usuarios} pessoas da equipe.`,
}

// Dor do cliente → como o Básico resolve (tabela do briefing).
export const dores = [
  { dor: 'Boleto esquecido e juros pagos', resolve: 'Boletos cadastrados com vencimento, mostrando o que vence e o que já venceu.' },
  { dor: 'Pix pago sem registro', resolve: 'Cada Pix lançado com quem recebeu, valor e motivo.' },
  { dor: 'Compras pedidas no grupo do WhatsApp', resolve: 'Solicitações de compra em fila, com quem pediu e se já foi comprado.' },
  { dor: 'Não sabe quanto gasta com cada fornecedor', resolve: 'Cadastro de fornecedores e relatórios por fornecedor e por período.' },
  { dor: 'Contas fixas somem da cabeça', resolve: 'Despesas fixas (aluguel, luz, internet) cadastradas uma vez.' },
  { dor: 'Não sabe se o preço está dando lucro', resolve: 'CMV: quanto a mercadoria pesa no faturamento.' },
  { dor: 'Todo mundo vê tudo', resolve: 'Usuários e grupos com permissão por aba.' },
]

export type Grupo = { id: 'contas' | 'compras' | 'resultado' | 'equipe'; titulo: string; itens: { nome: string; texto: string }[] }

// "O que o cliente ganha, aba por aba", agrupado como o dono pensa o negócio.
export const grupos: Grupo[] = [
  {
    id: 'contas', titulo: 'Contas a pagar',
    itens: [
      { nome: 'Boletos', texto: 'Todos os boletos num lugar só, com vencimento e situação. Nada de juros por esquecimento.' },
      { nome: 'PIX', texto: 'Registro de cada Pix pago, com quem recebeu e por quê.' },
      { nome: 'Despesas fixas', texto: 'Aluguel, luz, internet e salários cadastrados uma vez e lembrados todo mês.' },
    ],
  },
  {
    id: 'compras', titulo: 'Compras e fornecedores',
    itens: [
      { nome: 'Solicitações e compras', texto: 'A equipe pede pelo sistema, o responsável aprova e compra. Acabou o pedido perdido no grupo.' },
      { nome: 'Fornecedores e prestadores', texto: 'Contatos, CNPJ e histórico de cada um.' },
      { nome: 'Marcas', texto: 'As marcas que a empresa compra, para comparar e padronizar.' },
    ],
  },
  {
    id: 'resultado', titulo: 'Resultado',
    itens: [
      { nome: 'Visão geral', texto: 'O resumo do dinheiro da empresa assim que você entra no sistema.' },
      { nome: 'CMV', texto: 'Quanto a mercadoria comprada pesa no faturamento, para ajustar o preço antes de perder margem.' },
      { nome: 'Relatórios', texto: 'Gastos por período, fornecedor e categoria, para exportar e mandar para o contador.' },
    ],
  },
  {
    id: 'equipe', titulo: 'Equipe e segurança',
    itens: [
      { nome: 'Mural', texto: 'Avisos para a equipe dentro do sistema.' },
      { nome: 'Usuários e grupos', texto: `Até ${oferta.usuarios} pessoas, cada uma vendo só o que precisa.` },
      { nome: 'Segurança', texto: 'Os dados de cada empresa ficam separados no banco, e todo acesso fica registrado.' },
    ],
  },
]

// As 14 abas liberadas no Básico (API v2.4.04).
export const abas = [
  'Visão geral', 'Mural', 'Fornecedores', 'Prestadores de serviços', 'Solicitações e compras', 'Boletos', 'PIX',
  'Despesas fixas', 'CMV', 'Marcas', 'Relatórios', 'Usuários', 'Grupos e perfis', 'Configurações',
]

export const passos = [
  { titulo: 'Escolha o Básico', texto: 'Preencha empresa, CNPJ ou CPF, nome, e-mail e WhatsApp.' },
  { titulo: 'Pague', texto: 'Na página segura do Asaas, por Pix, boleto ou cartão.' },
  { titulo: 'Receba o e-mail', texto: 'Com o botão "Criar minha conta". No Pix e no cartão leva minutos; no boleto, até 3 dias úteis.' },
  { titulo: 'Crie a senha', texto: 'E entre direto no sistema, com a empresa já pronta.' },
  { titulo: 'Cadastre a equipe', texto: `Até ${oferta.usuarios} usuários, e comece a lançar boletos e compras no mesmo dia.` },
]

// "Cresceu?": comparativo curto com o Profissional (sem o Max).
export const cresceu = [
  { item: 'Mensalidade', b: `R$ ${oferta.preco}`, p: `R$ ${oferta.proPreco}` },
  { item: 'Usuários inclusos', b: String(oferta.usuarios), p: String(oferta.proUsuarios) },
  { item: 'Financeiro, contas e compras', b: true, p: true },
  { item: 'Ponto dos funcionários', b: false, p: true },
  { item: 'Estoque, inventário e ficha técnica', b: false, p: true },
  { item: 'Escala, diaristas e motoboys', b: false, p: true },
  { item: 'Tarefas, agenda e ranking', b: false, p: true },
]

export const duvidas = [
  { q: 'Tem fidelidade?', a: 'Não. A cobrança é mensal: para cancelar, é só pedir à nossa equipe.' },
  { q: 'Como pago?', a: 'Por Pix, boleto ou cartão, na página segura do Asaas. Não guardamos dados de cartão.' },
  { q: 'Quando consigo usar?', a: 'Assim que o pagamento é confirmado, chega um e-mail para criar a conta. No Pix e no cartão leva minutos; no boleto, até 3 dias úteis.' },
  { q: 'Não recebi o e-mail.', a: 'Confira o spam. Na página de criar conta dá para pedir um link novo, ou é só falar com a gente.' },
  { q: `E se eu precisar de mais de ${oferta.usuarios} pessoas?`, a: `Cada usuário extra custa R$ ${oferta.extra} por mês. Com 9 ou mais pessoas, o Profissional sai mais barato.` },
  { q: 'O Básico tem ponto dos funcionários?', a: 'Não. O ponto está no Profissional e no Max.' },
  { q: 'Posso mudar de plano depois?', a: 'Sim. As abas novas aparecem na hora, e nada do que já foi lançado se perde.' },
  { q: 'Meus dados ficam seguros?', a: 'Cada empresa tem os dados separados das outras no banco, com proteção que impede uma empresa de ver dados de outra. Todo acesso fica registrado.' },
  { q: 'Funciona no celular?', a: 'Sim, no navegador do celular, do tablet e do computador.' },
  { q: 'E se eu cancelar?', a: 'Você pode pedir a exportação de todos os seus dados antes de encerrar, e a exclusão definitiva quando quiser, como prevê a LGPD.' },
]
