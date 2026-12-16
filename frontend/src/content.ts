// Todo o texto da landing fica aqui — edite sem mexer nos componentes.
// Os recursos descritos foram levantados do código do sistema (divino-mineiro-erp, v2.1.19).

export const brand = {
  name: 'ERP Divino',
  whatsapp: '5500000000000', // só números, com DDI e DDD
  email: 'contato@seudominio.com.br',
}

export const nav = [
  { label: 'O que o ERP Divino faz', href: '#recursos' },
  { label: 'Planos e preços', href: '#planos' },
  { label: 'Perguntas frequentes', href: '#duvidas' },
]

export const trial = {
  days: 7,
  cta: 'Testar grátis por 7 dias',
  short: 'Testar grátis',
  note: 'Sem cartão de crédito · Cancele quando quiser',
}

export const hero = {
  eyebrow: 'Gestão para restaurantes',
  title: 'O restaurante inteiro rodando na mesma tela.',
  subtitle:
    'Ponto com reconhecimento facial, tarefas com foto, motoboys, fornecedores, CMV e financeiro. Feito dentro de um restaurante em operação, não numa planilha de escritório.',
  secondaryCta: 'Agendar demonstração',
}

export const highlights = ['Celular, tablet e computador', 'Tema claro e escuro', 'Cada pessoa vê só o que pode', 'Suporte em português']

export const segments = ['Restaurantes', 'Bares', 'Lanchonetes', 'Pizzarias', 'Padarias', 'Cozinhas industriais', 'Delivery']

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
    kicker: 'Ponto',
    title: 'O ponto batido pelo rosto, no tablet da entrada.',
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
    kicker: 'Rotina da equipe',
    title: 'Tarefa só termina com foto. E vale ponto no ranking.',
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
    kicker: 'Compras e CMV',
    title: 'Tire foto da nota. Veja na hora quanto o fornecedor aumentou.',
    text: 'Mande o XML ou fotografe a nota fiscal. O sistema compara cada item com a última compra e aprende qual produto é qual para as próximas notas.',
    bullets: [
      'Preço antes → agora, item por item, em vermelho e verde',
      'Gráfico de variação por fornecedor em 1, 7 ou 30 dias',
      'Ficha técnica dos pratos e CMV exportado em Excel e PDF',
      'Pedido ao fornecedor com a mensagem pronta para o WhatsApp',
    ],
    screen: 'cmv',
  },
  {
    id: 'financeiro',
    kicker: 'Financeiro',
    title: 'Boleto por foto, PIX com QR Code e DRE do mês.',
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
    kicker: 'Motoboys e diaristas',
    title: 'Motoboys e diaristas sem papelzinho.',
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
  { icon: 'chef', title: 'Ficha técnica', text: 'Ingredientes e custo de cada prato, ligados ao CMV.' },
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
  columns: ['Caderno + planilha + WhatsApp', 'ERP Divino'],
  rows: [
    'Ponto com reconhecimento facial',
    'Prova em foto de cada tarefa',
    'Variação de preço do fornecedor',
    'Fechamento de motoboys e diaristas',
    'Boleto por foto e PIX com QR Code',
    'Permissões e registro de quem fez o quê',
    'Tudo no celular da equipe',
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
  { title: 'Cadastre-se', text: 'Leva dois minutos e não pede cartão. Nossa equipe chama você no WhatsApp.' },
  { title: 'Configuramos com você', text: 'Equipe, grupos de acesso, fornecedores e a rotina de tarefas do seu restaurante.' },
  { title: 'Use por 7 dias', text: 'Bata ponto, rode as tarefas e lance notas. Gostou? Escolha um plano. Não gostou? Não paga nada.' },
]

// ATENÇÃO: valores de exemplo — ajuste antes de publicar.
export const plans = [
  {
    name: 'Essencial',
    price: 'R$ 149',
    period: '/mês',
    description: 'Para organizar a rotina da equipe.',
    items: ['Até 10 colaboradores', 'Tarefas com foto e ranking', 'Ponto e apuração', 'Agenda, mural e escala'],
    featured: false,
    cta: 'trial',
  },
  {
    name: 'Profissional',
    price: 'R$ 299',
    period: '/mês',
    description: 'Operação completa do restaurante.',
    items: ['Até 30 colaboradores', 'Tudo do Essencial', 'Terminal facial no tablet', 'Fornecedores, CMV e ficha técnica', 'Motoboys, diaristas e financeiro'],
    featured: true,
    cta: 'trial',
  },
  {
    name: 'Rede',
    price: 'Sob consulta',
    period: '',
    description: 'Para quem tem mais de uma casa.',
    items: ['Colaboradores ilimitados', 'Tudo do Profissional', 'Implantação acompanhada', 'Treinamento da equipe', 'Gerente de conta'],
    featured: false,
    cta: 'demo',
  },
]

export const faq = [
  { q: 'Como funciona o teste grátis?', a: 'Você preenche o formulário, nossa equipe libera o acesso e ajuda na configuração. São 7 dias com os recursos do plano Profissional, sem cartão de crédito. No fim, você escolhe se quer continuar.' },
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera na entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O reconhecimento facial é seguro?', a: 'Ele pede o rosto de frente e depois virado, o que barra foto impressa ou na tela de outro celular. O rosto só é cadastrado com o consentimento do funcionário, conforme a LGPD.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML ou foto) para controlar preços e CMV. A emissão continua no sistema que você já usa.' },
  { q: 'Tem fidelidade?', a: 'Não. Você pode cancelar quando quiser e exportar seus dados.' },
]

// Opções do formulário de qualificação
export const companySizes = ['1 a 5 pessoas', '6 a 20 pessoas', '21 a 50 pessoas', 'Mais de 50 pessoas']
export const currentSystems = ['Planilha / caderno', 'Sistema de PDV', 'Outro sistema de gestão', 'Nada ainda']
export const revenueRanges = ['Até R$ 30 mil/mês', 'R$ 30 a 100 mil/mês', 'R$ 100 a 500 mil/mês', 'Acima de R$ 500 mil/mês', 'Prefiro não informar']

// Mensagem que já vem escrita quando o lead abre o WhatsApp depois do formulário
export function whatsappMessage(intent: 'trial' | 'demo', name: string, company: string) {
  const what = intent === 'trial' ? 'liberar meu teste grátis' : 'agendar uma demonstração'
  return `Olá! Sou ${name}, da ${company}. Acabei de preencher o formulário no site e quero ${what} do ERP Divino.`
}
