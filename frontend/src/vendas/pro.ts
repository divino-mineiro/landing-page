// Landing de VENDA do plano Profissional (rota /pro e /profissional).
// Página de conversão: sem menu e sem links para o site institucional.
// Tudo aqui sai do plano Profissional em content.ts (o que ele inclui de verdade).
// Não coloque recurso que é só do Max (CMV completo, DRE, auditoria, vários tablets).
import { planos } from '../content'

const pro = planos.find((p) => p.id === 'profissional')!
const basico = planos.find((p) => p.id === 'basico')!

export const oferta = {
  plano: pro.nome,
  promo: pro.promo ?? pro.preco!, // 1º mês
  preco: pro.preco!, // a partir do 2º mês
  usuarios: pro.usuarios,
  extra: pro.extra,
  porPessoa: Math.round(Number(pro.preco) / 15), // R$ 197 ÷ 15 usuários
}

// A página de venda NÃO cita nome de plano nem outras opções: para quem cai aqui,
// existe só esta oferta.
export const hero = {
  selo: `Oferta de entrada · 1º mês por R$ ${oferta.promo}`,
  titulo: 'Tire a sua empresa do caderno, do grupo do WhatsApp e da memória.',
  texto:
    'Ponto pelo rosto no tablet, tarefas que só terminam com foto, notas de compra com o preço de antes e de agora, motoboys e o caixa da empresa. Tudo num lugar só, para até 15 pessoas.',
  cta: `Quero começar por R$ ${oferta.promo}`,
}

// Dor → consequência. Cada "hoje" vira um "com o Profissional" mais abaixo.
export const dores = [
  { dor: 'Ponto no caderno', custo: 'Briga no fim do mês por hora que ninguém consegue provar.' },
  { dor: 'Tarefa "feita" que ninguém viu', custo: 'A limpeza e a rotina dependem de você cobrar todo dia.' },
  { dor: 'Fornecedor aumenta e ninguém percebe', custo: 'O aumento vai saindo do seu lucro, nota após nota.' },
  { dor: 'Diária de motoboy no papelzinho', custo: 'Pagamento esquecido, conta que não fecha na sexta.' },
  { dor: 'Boleto escondido na gaveta', custo: 'Juros e multa por conta que venceu sem ninguém lembrar.' },
]

export type Bloco = {
  id: string
  kicker: string
  titulo: string
  texto: string
  itens: string[]
  tela: 'ponto' | 'tarefas' | 'nota' | 'motoboys' | 'escala'
}

export const blocos: Bloco[] = [
  {
    id: 'ponto', kicker: 'Ponto facial', tela: 'ponto',
    titulo: 'O ponto batido pelo rosto, no tablet da entrada.',
    texto: 'O tablet abre direto no terminal, em tela cheia. A pessoa olha de frente, vira o rosto e o sistema registra a batida.',
    itens: [
      'Prova de vida em dois passos: foto impressa ou na tela não passa',
      'Apuração com faltas, atrasos e saldo',
      'Cada funcionário vê a própria apuração',
      '1 tablet e até 50 funcionários no ponto',
    ],
  },
  {
    id: 'tarefas', kicker: 'Rotina da equipe', tela: 'tarefas',
    titulo: 'Tarefa só termina com foto. E vale ponto no ranking.',
    texto: 'As tarefas chegam no horário certo para cada pessoa. Para concluir, a pessoa manda a foto, e você aprova ou devolve.',
    itens: [
      'De 1 a 3 fotos para concluir a tarefa',
      'Aprovar ou devolver para refazer',
      'Ranking da equipe por atividade aprovada',
      'Zona de tarefas: quem quer pontos extras pega as livres',
    ],
  },
  {
    id: 'nota', kicker: 'Notas de compra', tela: 'nota',
    titulo: 'Tire foto da nota e veja o que o fornecedor aumentou.',
    texto: 'Mande o XML, o PDF ou a foto da nota. O sistema compara cada item com a última compra e atualiza os preços.',
    itens: [
      'Preço de antes e de agora, item por item',
      'Estoque e inventário dos bens da empresa',
      'Pedido ao fornecedor com a mensagem pronta no WhatsApp',
      'Boleto por foto e PIX com aviso de vencimento em 24 h',
    ],
  },
  {
    id: 'motoboys', kicker: 'Motoboys e diaristas', tela: 'motoboys',
    titulo: 'Motoboys, diaristas e freelancers sem papelzinho.',
    texto: 'Marque quem trabalhou ou folgou, lance o frete e feche a semana com o total a pagar.',
    itens: [
      'Grade da semana por pessoa',
      'Fechamento semanal com o total a pagar',
      'Aviso de pagamento pendente',
      'Extratos e fluxo de caixa no mesmo sistema',
    ],
  },
  {
    id: 'escala', kicker: 'Escala e agenda', tela: 'escala',
    titulo: 'Folga, falta e extra de todo mundo num calendário só.',
    texto: 'O calendário de escala mostra a semana da equipe por cor, com os feriados nacionais já marcados.',
    itens: [
      'Folga, presença, falta, extra e banco de horas',
      'Feriados nacionais automáticos; os da sua cidade você lança',
      'Agenda da equipe e do gestor',
      'Ficha técnica: o passo a passo anexado à tarefa',
    ],
  },
]

// Tudo que vem, numa lista só (Básico + o que o Profissional soma), sem citar planos.
// O ponto (celular e facial) é só do Profissional para cima: vem da lista do Pro.
const rotulo = (i: string) =>
  i.startsWith('Ponto pelo celular') ? 'Ponto pelo celular + apuração'
  : i.startsWith('Ponto facial') ? 'Ponto facial em 1 tablet (até 50 funcionários)'
  : i === 'Relatórios básicos' ? null
  : i
export const tudo = [...basico.inclui.filter((i) => !i.startsWith('Suporte')), ...pro.inclui]
  .map(rotulo)
  .filter((i): i is string => !!i)

export const comparacao = {
  colunas: ['Caderno, planilha e WhatsApp', 'Com o ERP Divino'],
  linhas: [
    'Ponto pelo rosto no tablet',
    'Prova em foto de cada tarefa',
    'Preço de antes e de agora em cada nota',
    'Fechamento de motoboys e diaristas',
    'Boleto por foto e aviso de vencimento',
    'Cada pessoa vê só o que pode',
    'Tudo no celular da equipe',
  ],
}

// Compra automática: pagou, recebeu o acesso. O formulário da página é só para dúvidas.
export const passos = [
  { titulo: 'Clique em comprar', texto: `Pague R$ ${oferta.promo} do 1º mês no ambiente seguro de pagamento. Leva poucos minutos.` },
  { titulo: 'Receba o seu acesso', texto: 'Assim que o pagamento é confirmado, o acesso ao sistema chega no seu e-mail.' },
  { titulo: 'Coloque a equipe para usar', texto: 'Cadastre a equipe e comece: ponto, tarefas e notas no celular, no tablet e no computador.' },
]

export const duvidas = [
  { q: `Quanto custa depois do 1º mês?`, a: `O 1º mês sai por R$ ${oferta.promo}. A partir do 2º mês, são R$ ${oferta.preco} por mês, com ${pro.usuarios.toLowerCase()}.` },
  { q: 'E se a minha equipe tiver mais de 15 pessoas usando?', a: `Cada usuário a mais custa R$ 25 por mês. No ponto facial, cabem até 50 funcionários.` },
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera na entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O reconhecimento facial é seguro?', a: 'Ele pede o rosto de frente e depois virado, o que barra foto impressa ou na tela de outro celular. O rosto só é cadastrado com o consentimento do funcionário, conforme a LGPD.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML, PDF ou foto) para controlar os preços. A emissão continua no sistema que você já usa.' },
  { q: 'O assistente virtual é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números que você pode ver e leva até a página certa.' },
]
