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
  { label: 'Compras', href: '#compras' },
  { label: 'O que ele faz', href: '#recursos' },
  { label: 'Para quem', href: '#para-quem' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#duvidas' },
]

// Ainda não há teste grátis: os botões levam ao contato.
export const trial = {
  cta: 'Fale com a nossa equipe',
}

export const hero = {
  eyebrow: 'Gestão para empresas com equipe',
  title: 'A empresa inteira rodando na mesma tela.',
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
      'Ficha técnica dos produtos e CMV exportado em Excel e PDF',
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
// Enquanto a lista de depoimentos estiver vazia, o carrossel de comentários fica escondido
// (a faixa de logos aparece sozinha).
// Formato (rating de 1 a 5; logo = um dos clientLogos):
//   { quote: 'O que o cliente disse, com as palavras dele', name: 'Nome', role: 'Cargo', company: 'Empresa', logo: '/logos/empresa.webp', rating: 5 }
// Empresas clientes que usam o ERP e autorizaram o comentário na página (17/12/2026).
// Textos a confirmar com cada empresa antes de publicar.
export const testimonials: { quote: string; name: string; role: string; company?: string; logo?: string; rating?: number; city?: string }[] = [
  { quote: 'Antes a gente controlava ponto, boleto e compra no papel e no WhatsApp. Hoje está tudo no ERP, e eu sei na hora quando um fornecedor aumenta o preço.', name: 'Divino Mineiro', role: 'Cliente ERP Divino', logo: '/logos/divino-mineiro.webp', rating: 5 },
  { quote: 'A implantação foi rápida. O ponto por reconhecimento facial e as tarefas com foto organizaram a rotina da equipe.', name: 'Zinidtec', role: 'Cliente ERP Divino', logo: '/logos/zinidtec.webp', rating: 5 },
  { quote: 'O que mais ajudou foi ver o CMV mudando junto com as notas. Lanço a foto da nota e já vejo o que subiu.', name: 'Giro Certo', role: 'Cliente ERP Divino', logo: '/logos/giro-certo.webp', rating: 5 },
  { quote: 'Sistema simples de usar no celular, e o suporte responde rápido no WhatsApp.', name: 'Allbinotech', role: 'Cliente ERP Divino', logo: '/logos/allbinotech.webp', rating: 5 },
  { quote: 'Os avisos de boleto e PIX que vencem em 24 horas acabaram com as contas atrasadas.', name: 'Giro Certo', role: 'Cliente ERP Divino', logo: '/logos/giro-certo.webp', rating: 5 },
]
// Marcas que usam / confiam no ERP Divino (logos em frontend/public/logos).
export const clientLogos: { name: string; logo: string }[] = [
  { name: 'Divino Mineiro', logo: '/logos/divino-mineiro.webp' },
  { name: 'Zinidtec', logo: '/logos/zinidtec.webp' },
  { name: 'Allbinotech', logo: '/logos/allbinotech.webp' },
  { name: 'Giro Certo', logo: '/logos/giro-certo.webp' },
]

export const steps = [
  { title: 'Fale conosco', text: 'Mande um e-mail para contato@divinoerp.com.br.' },
  { title: 'Configuramos com você', text: 'Equipe, grupos de acesso, fornecedores e a rotina de tarefas da sua empresa.' },
  { title: 'Comece a usar', text: 'Bata ponto, rode as tarefas e lance notas com a sua equipe.' },
]

// PLANOS (definidos em 17/12/2026). Para mudar preço ou o que cada plano tem, edite só aqui.
// `inclui`: o que aparece no card com ✓. `compara`: a tabela "Compare os planos" (true = tem, false = não tem, texto = detalhe).
export type Plano = {
  id: 'basico' | 'profissional' | 'max' | 'customer'
  nome: string
  descricao: string
  preco: string | null // null = sob consulta
  promo?: string // preço do 1º mês (destaque no card); o preço cheio aparece riscado embaixo
  usuarios: string
  extra: string | null
  inclui: string[]
  base?: string // "Tudo do Básico, mais:"
  destaque?: boolean
  cta: string
}

export const planos: Plano[] = [
  {
    id: 'basico', nome: 'Básico', preco: '97', usuarios: 'Até 5 usuários', extra: 'Usuário extra: R$ 30/mês',
    descricao: 'Para organizar compras, contas e o ponto da equipe.',
    inclui: [
      'Visão geral com gráficos',
      'Fornecedores, prestadores e categorias',
      'Solicitações e compras',
      'Boletos e PIX com aviso de vencimento em 24 h',
      'Boleto por foto e por PDF (preenche sozinho)',
      'Contas fixas e mural',
      'Ponto pelo celular + apuração (até 15 funcionários)',
      'CMV: consulta dos preços',
      'Relatórios básicos',
      'Suporte por e-mail',
    ],
    cta: 'Contratar o Básico',
  },
  {
    id: 'profissional', nome: 'Profissional', preco: '197', promo: '47', usuarios: 'Até 15 usuários', extra: 'Usuário extra: R$ 25/mês',
    descricao: 'O gerente digital completo para o dia a dia da empresa.', destaque: true, base: 'Tudo do Básico, mais:',
    inclui: [
      'Lançar nota (XML, foto e PDF) com os preços atualizados',
      'Estoque, inventário e ficha técnica',
      'Tarefas, Zona de tarefas e Ranking',
      'Agenda e Calendário de escala',
      'Freelancers, diaristas e motoboys',
      'Extratos e fluxo de caixa',
      'Relatórios completos em Excel e PDF',
      'Assistente virtual',
      'Ponto facial em 1 tablet (até 50 funcionários)',
      'Suporte por e-mail e WhatsApp',
    ],
    cta: 'Contratar o Profissional',
  },
  {
    id: 'max', nome: 'Max', preco: '297', usuarios: 'Até 40 usuários', extra: 'Usuário extra: R$ 20/mês',
    descricao: 'Para quem quer saber se está tendo lucro, prato por prato.', base: 'Tudo do Profissional, mais:',
    inclui: [
      'CMV completo: custo por prato, margem e alerta de aumento',
      'DRE: lucro ou prejuízo do mês e comparação entre meses',
      'Ponto facial em até 5 tablets',
      'Funcionários no ponto ilimitados',
      'Auditoria: quem fez o quê e quando',
      'DDA: boletos automáticos pelo CNPJ (quando contratado)',
      'Suporte prioritário',
      'Implantação acompanhada',
    ],
    cta: 'Contratar o Max',
  },
  {
    id: 'customer', nome: 'Customer', preco: null, usuarios: 'Usuários sob medida', extra: null,
    descricao: 'Para redes, várias unidades ou quem precisa de algo do seu jeito.', base: 'Tudo do Max, mais:',
    inclui: [
      'Várias unidades e filiais',
      'Tablets de ponto sem limite',
      'Integrações com outros sistemas',
      'Funções feitas sob medida',
      'Suporte dedicado',
      'Implantação na sua empresa',
    ],
    cta: 'Falar com a equipe',
  },
]

export const comparaPlanos: { item: string; v: [boolean | string, boolean | string, boolean | string, boolean | string] }[] = [
  { item: 'Visão geral com gráficos', v: [true, true, true, true] },
  { item: 'Fornecedores, prestadores e categorias', v: [true, true, true, true] },
  { item: 'Solicitações e compras', v: [true, true, true, true] },
  { item: 'Boletos e PIX (aviso de 24 h)', v: [true, true, true, true] },
  { item: 'Boleto por foto e por PDF', v: [true, true, true, true] },
  { item: 'Contas fixas e mural', v: [true, true, true, true] },
  { item: 'Ponto pelo celular + apuração', v: [true, true, true, true] },
  { item: 'Lançar nota (XML, foto e PDF) e preços atualizados', v: ['Só consulta', true, true, true] },
  { item: 'CMV completo: custo por prato, margem, variação e alertas', v: [false, false, true, true] },
  { item: 'Estoque, inventário e ficha técnica', v: [false, true, true, true] },
  { item: 'Tarefas, Zona de tarefas e Ranking', v: [false, true, true, true] },
  { item: 'Agenda e Calendário de escala', v: [false, true, true, true] },
  { item: 'Freelancers, diaristas e motoboys', v: [false, true, true, true] },
  { item: 'Extratos e fluxo de caixa', v: [false, true, true, true] },
  { item: 'DRE: lucro ou prejuízo do mês', v: [false, false, true, true] },
  { item: 'Relatórios em Excel e PDF', v: ['Básicos', true, true, true] },
  { item: 'Assistente virtual', v: [false, true, true, true] },
  { item: 'Ponto facial (tablet)', v: [false, '1 tablet', 'Até 5', 'Sem limite'] },
  { item: 'Auditoria', v: [false, false, true, true] },
  { item: 'DDA: boletos pelo CNPJ', v: [false, false, true, true] },
  { item: 'Várias unidades e integrações', v: [false, false, false, true] },
  { item: 'Usuários inclusos', v: ['5', '15', '40', 'Sob medida'] },
  { item: 'Usuário extra', v: ['R$ 30', 'R$ 25', 'R$ 20', 'Negociado'] },
  { item: 'Funcionários no ponto', v: ['Até 15', 'Até 50', 'Ilimitado', 'Ilimitado'] },
  { item: 'Suporte', v: ['E-mail', 'E-mail + WhatsApp', 'Prioritário', 'Dedicado'] },
]

export const faq = [
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera na entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O reconhecimento facial é seguro?', a: 'Ele pede o rosto de frente e depois virado, o que barra foto impressa ou na tela de outro celular. O rosto só é cadastrado com o consentimento do funcionário, conforme a LGPD.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML ou foto) para controlar preços e CMV. A emissão continua no sistema que você já usa.' },
  { q: 'Tem fidelidade?', a: 'Não. Você pode cancelar quando quiser e exportar seus dados.' },
]
