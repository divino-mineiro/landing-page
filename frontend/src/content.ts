// Todo o texto da landing fica aqui — edite sem mexer nos componentes.
// Os recursos descritos foram levantados do código do sistema (divino-mineiro-erp, v2.1.19).
const phone = (import.meta.env.VITE_WHATSAPP ?? '').replace(/[^0-9]/g, '')
const email = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim() || 'contato@divinoerp.com.br'
const validPhone = /^[1-9]\d{9,14}$/.test(phone) && phone !== '5500000000000'
const validEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) && !email.endsWith('@seudominio.com.br')

export const brand = {
  name: 'ERP Divino',
  whatsapp: validPhone ? phone : '',
  email: validEmail ? email : '',
}

export const nav = [
  { label: 'O que o ERP Divino faz', href: '#recursos' },
  { label: 'Planos e preços', href: '#planos' },
  { label: 'Perguntas frequentes', href: '#duvidas' },
]

// Ainda não há teste grátis: os botões levam ao contato.
export const trial = {
  cta: 'Fale com a nossa equipe',
}

export const hero = {
  eyebrow: 'Seu gerente digital',
  title: 'O gerente que sua empresa precisava. E que nunca tira folga.',
  subtitle:
    'Ponto com reconhecimento facial, tarefas com foto, motoboys, fornecedores, CMV e financeiro. Nasceu dentro de uma operação de verdade, não numa planilha de escritório.',
  secondaryCta: 'Agendar demonstração',
}

export const highlights = ['Celular, tablet e computador', 'Tema claro e escuro', 'Cada pessoa vê só o que pode', 'Suporte em português']

export const segments = ['Restaurantes e bares', 'Lanchonetes e padarias', 'Delivery', 'Comércio e varejo', 'Mercados e atacados', 'Clínicas e salões', 'Oficinas', 'Academias', 'Serviços e escritórios']

// Números em destaque — fatos do próprio sistema, não promessas de resultado
export const impact = [
  { value: 30, suffix: '+', label: 'telas integradas, do ponto à DRE' },
  { value: 3, suffix: '', label: 'fotos por tarefa, no máximo, para provar que foi feito' },
  { value: 2, suffix: ' passos', label: 'no reconhecimento facial: de frente e rosto virado' },
  { value: 30, suffix: ' dias', label: 'de variação de preço por fornecedor, num gráfico' },
]

export const beforeAfter = [
  { before: 'Ponto no caderno e briga no fim do mês', after: 'Funcionário bate o ponto pelo rosto no tablet da entrada e vê a própria apuração' },
  { before: 'Rotina de limpeza que "foi feita" sem ninguém ver', after: 'Tarefa só conclui com foto, e o gestor aprova ou devolve para refazer' },
  { before: 'Fornecedor aumenta o preço e ninguém percebe', after: 'Foto da nota mostra na hora o que subiu e o que baixou desde a última compra' },
  { before: 'Diária de motoboy anotada no papel', after: 'Diárias, fretes e adiantamentos com fechamento semanal e aviso de pendência' },
  { before: 'Boleto vencido escondido na gaveta', after: 'Boleto lido por foto, PIX com QR Code e extrato conciliado' },
]

export type Showcase = {
  id: string
  kicker: string
  title: string
  text: string
  bullets: string[]
  screen: 'ponto' | 'tarefas' | 'cmv' | 'financeiro' | 'motoboys'
}

export const showcases: Showcase[] = [
  {
    id: 'ponto',
    kicker: 'Ele controla o ponto',
    title: 'Sabe quem chegou, quem atrasou e quem faltou. Sem você perguntar.',
    text: 'O tablet abre direto no terminal, em tela cheia, sem menu e sem acesso a mais nada. A pessoa olha de frente, vira o rosto e pronto: o sistema reconhece quem é e registra a batida.',
    bullets: [
      'Prova de vida em dois passos: foto impressa ou na tela não passa',
      'Apuração com faltas, atrasos e saldo, já descontando feriados e folgas',
      'Cada funcionário vê a própria apuração; o gestor justifica faltas',
      'Cadastro do rosto com consentimento (LGPD), exportação em CSV',
    ],
    screen: 'ponto',
  },
  {
    id: 'tarefas',
    kicker: 'Ele cobra a rotina',
    title: 'Distribui as tarefas, cobra a foto e só dá como feito o que foi provado.',
    text: 'As tarefas recorrentes aparecem no horário certo, cada pessoa tem o próprio quadro e o checklist vai sendo marcado durante a execução.',
    bullets: [
      'De 1 a 3 fotos obrigatórias para concluir, sem exceção',
      'Gestor aprova ou devolve para refazer',
      'Pontos por atividade aprovada e ranking da equipe',
      'Zona de tarefas: quem quer pontos extras pega tarefas livres',
    ],
    screen: 'tarefas',
  },
  {
    id: 'cmv',
    kicker: 'Ele vigia os preços',
    title: 'Confere cada nota e avisa quando o fornecedor aumentou.',
    text: 'Mande o XML ou fotografe a nota fiscal. O sistema compara cada item com a última compra e aprende qual produto é qual para as próximas notas.',
    bullets: [
      'Preço antes → agora, item por item, em vermelho e verde',
      'Gráfico de variação por fornecedor em 1, 7 ou 30 dias',
      'Ficha técnica dos produtos e CMV exportado em Excel e PDF',
      'Pedido ao fornecedor com a mensagem pronta para o WhatsApp',
    ],
    screen: 'cmv',
  },
  {
    id: 'financeiro',
    kicker: 'Ele cuida das contas',
    title: 'Não deixa boleto vencer escondido e fecha a DRE do mês.',
    text: 'Aponte a câmera para o código de barras e o boleto entra com valor e vencimento. Importe o extrato do banco e concilie sem digitar.',
    bullets: [
      'Leitura do código de barras do boleto pela câmera',
      'QR Code de PIX gerado no sistema',
      'Extrato em OFX ou CSV, conciliação e DRE gerencial',
      'Despesas fixas e uso pessoal separados do caixa da empresa',
    ],
    screen: 'financeiro',
  },
  {
    id: 'motoboys',
    kicker: 'Ele fecha a semana',
    title: 'Sabe quem trabalhou, quanto cada um tem a receber e quem ainda não foi pago.',
    text: 'Marque quem trabalhou ou folgou em cada dia, lance o frete e pague o dia com um toque. Diaristas são escalados por data e pagos na mesma tela.',
    bullets: [
      'Grade da semana: trabalhou, folga ou pendente por dia',
      'Fechamento semanal com total a pagar',
      'Aviso de pagamento pendente no fim de semana',
      'Escala de diaristas por data, com Pagar e Desvincular',
    ],
    screen: 'motoboys',
  },
]

export type Module = { icon: string; title: string; text: string }

export const modules: Module[] = [
  { icon: 'calendar', title: 'Calendário de escala', text: 'Folga, falta, extra e banco de horas por cor. Feriados nacionais automáticos e os da sua cidade.' },
  { icon: 'agenda', title: 'Agenda', text: 'Compromissos da equipe e do gestor no mesmo lugar.' },
  { icon: 'megaphone', title: 'Mural', text: 'Avisos para a equipe, sem depender do grupo do WhatsApp.' },
  { icon: 'chef', title: 'Ficha técnica', text: 'Insumos e custo de cada produto, ligados ao CMV.' },
  { icon: 'package', title: 'Estoque e inventário', text: 'Contagem, entradas e saídas dos insumos.' },
  { icon: 'truck', title: 'Fornecedores', text: 'Cadastro, categorias, marcas e histórico de preço por produto.' },
  { icon: 'cart', title: 'Solicitações de compra', text: 'A equipe pede, o gestor aprova e o pedido sai pronto.' },
  { icon: 'chart', title: 'Relatórios', text: 'Atividades, ranking, ponto e financeiro, com exportação.' },
  { icon: 'shield', title: 'Grupos e permissões', text: 'Cada grupo e cada pessoa vê só o que pode, até a página inicial.' },
  { icon: 'scroll', title: 'Auditoria', text: 'Fica registrado quem fez o quê, e quando.' },
  { icon: 'user', title: 'Portal do colaborador', text: 'Cada funcionário tem o próprio endereço e entra direto nas suas tarefas.' },
  { icon: 'bell', title: 'Notificações', text: 'Avisos no celular quando uma tarefa chega ou é devolvida.' },
]

export const comparison = {
  columns: ['Gestão no improviso', 'Com o gerente digital'],
  rows: [
    'Está de olho todos os dias, inclusive fim de semana e feriado',
    'Confere cada tarefa com foto antes de dar como feita',
    'Sabe na hora quem faltou ou atrasou',
    'Percebe quando o fornecedor aumenta o preço',
    'Lembra do boleto e do pagamento de motoboys e diaristas',
    'Registra quem fez o quê, e quando',
    'Responde a equipe e mostra o caminho de cada tela',
  ],
}

// Assistente guiado do sistema (o "chef" no canto da tela). Não é IA generativa:
// funciona por tópicos e consulta os dados atuais da tela escolhida.
export const assistant = {
  kicker: 'Ele conversa com a equipe',
  title: 'Um assistente dentro do sistema, para o dono e para cada funcionário.',
  text: 'Toque no chef no canto da tela, escolha o assunto e ele explica, mostra os números do momento e leva direto para a página certa. Cada pessoa só vê o que tem permissão para ver.',
  topics: ['Ponto e apuração', 'Tarefas e Zona de tarefas', 'Ranking', 'Boletos e PIX', 'DRE e extratos', 'Motoboys e diaristas', 'Fornecedores e CMV', 'Estoque e inventário'],
  chat: [
    { from: 'user', text: 'Ranking' },
    { from: 'bot', text: 'O ranking conta só tarefas aprovadas. Neste mês, a Juliana lidera com 2.215 pontos.' },
    { from: 'user', text: 'Boletos' },
    { from: 'bot', text: 'Há 3 boletos a vencer nesta semana, somando R$ 4.380,00. Quer abrir a página de Boletos?' },
  ],
}

// Só o que o sistema realmente lê, gera ou exporta hoje.
export const integrations = [
  { group: 'Entra no sistema', items: ['XML da nota fiscal', 'Foto da nota', 'Foto do boleto', 'Extrato OFX', 'Extrato CSV'] },
  { group: 'Sai do sistema', items: ['Excel', 'PDF', 'CSV', 'Impressão'] },
  { group: 'Pagamentos', items: ['QR Code PIX', 'Código de barras do boleto'] },
  { group: 'Comunicação', items: ['Mensagem pronta no WhatsApp', 'Notificações no celular'] },
]

export const trustPillars = [
  { title: 'Suporte humano', text: 'Gente de verdade no WhatsApp, em horário comercial.' },
  { title: 'Acesso controlado', text: 'Permissões por grupo e registro de quem fez o quê.' },
  { title: 'Ativação rápida', text: 'Equipe, fornecedores e rotina configurados com você.' },
  { title: 'Sem fidelidade', text: 'Cancele quando quiser e leve seus dados.' },
]

// PROVA SOCIAL — só coloque depoimentos e logos reais, com autorização do cliente.
// Enquanto as listas estiverem vazias, as seções ficam escondidas.
// Formato:
//   { quote: 'O que o cliente disse', name: 'Nome', role: 'Cargo, Empresa', city: 'Cidade/UF' }
export const testimonials: { quote: string; name: string; role: string; city?: string }[] = []
// Formato: { name: 'Empresa', logo: '/logos/empresa.svg' }  (arquivo em frontend/public/logos)
export const clientLogos: { name: string; logo: string }[] = []

export const steps = [
  { title: 'Fale conosco', text: 'Mande um e-mail para contato@divinoerp.com.br.' },
  { title: 'Configuramos com você', text: 'Equipe, grupos de acesso, fornecedores e a rotina de tarefas da sua empresa.' },
  { title: 'Comece a usar', text: 'Bata ponto, rode as tarefas e lance notas com a sua equipe.' },
]

// Nomes, valores e descrições dos planos ainda em definição.
export const plans = [
  { name: 'Básico', price: 'R$', period: '', description: '', items: [] as string[], featured: false },
  { name: 'Profissional', price: 'R$', period: '', description: '', items: [] as string[], featured: true },
  { name: 'Max', price: 'R$', period: '', description: '', items: [] as string[], featured: false },
]

export const faq = [
  { q: 'O ERP Divino substitui um gerente?', a: 'Ele assume a parte repetitiva da gerência: distribuir tarefas, cobrar e conferir com foto, controlar o ponto, lembrar de pagamentos e avisar quando algo sai do trilho. As decisões continuam com você e com quem você escolher.' },
  { q: 'O assistente é inteligência artificial?', a: 'Não. É um assistente guiado: você escolhe o assunto e ele explica a tela, mostra os números atuais que você tem permissão para ver e leva até a página certa.' },
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera na entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O reconhecimento facial é seguro?', a: 'Ele pede o rosto de frente e depois virado, o que barra foto impressa ou na tela de outro celular. O rosto só é cadastrado com o consentimento do funcionário, conforme a LGPD.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML ou foto) para controlar preços e CMV. A emissão continua no sistema que você já usa.' },
  { q: 'Tem fidelidade?', a: 'Não. Você pode cancelar quando quiser e exportar seus dados.' },
]
