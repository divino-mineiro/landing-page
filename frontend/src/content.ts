// Todo o texto da landing fica aqui — edite sem mexer nos componentes.
// Os recursos descritos foram levantados do código do sistema (divino-mineiro-erp, v2.1.19).
import { BASE_MENSAL, USUARIOS_GRATIS, funcoes } from './lib/montarPlano'
const phone = (import.meta.env.VITE_WHATSAPP ?? '').replace(/[^0-9]/g, '')
const email = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim() || 'contato@divinoerp.com.br'
const validPhone = /^[1-9]\d{9,14}$/.test(phone) && phone !== '5500000000000'
const validEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) && !email.endsWith('@seudominio.com.br')

export const brand = {
  name: 'ERP Divino',
  whatsapp: validPhone ? phone : '',
  email: validEmail ? email : '',
}

/**
 * Menu do cabeçalho (abre ao passar o mouse). Os links "#topo", "#equipe", "#recursos", "#compras",
 * "#pagamentos" e "#visao-geral" abrem o slide correspondente do carrossel do topo.
 * `chat: true` abre o assistente do site.
 */
type LinkMenu = { rotulo: string; href?: string; tag?: string; preco?: string; chat?: boolean }
export const menu: { id: string; rotulo: string; card: { img: string; titulo: string; texto: string; cta: string; href: string; contain?: boolean }; colunas: { titulo: string; links: LinkMenu[] }[] }[] = [
  {
    id: 'sistema', rotulo: 'O sistema',
    card: { img: '/mockup-visao-geral.webp', titulo: 'O gerente que nunca tira folga', texto: 'Passa o serviço para a equipe, confere com foto, controla o ponto e vigia os preços.', cta: 'Ver todas as telas', href: '/demonstracao' },
    colunas: [
      { titulo: 'Equipe', links: [{ rotulo: 'Faça mais com a sua equipe', href: '#equipe' }, { rotulo: 'O que ele faz', href: '#recursos' }, { rotulo: 'Assistente do sistema', href: '#assistente' }] },
      { titulo: 'Gestão', links: [{ rotulo: 'Compras e fornecedores', href: '#compras' }, { rotulo: 'PIX, boletos e despesas', href: '#pagamentos' }, { rotulo: 'Visão geral', href: '#visao-geral' }] },
    ],
  },
  {
    id: 'para-quem', rotulo: 'Para quem é',
    card: { img: '/personagens-divino.webp', contain: true, titulo: 'Para qualquer empresa com equipe', texto: 'Nasceu dentro de um restaurante em operação e serve para todo negócio que tem gente trabalhando junto.', cta: 'Ver sem sistema x com o ERP Divino', href: '#para-quem' },
    colunas: [
      { titulo: 'Alimentação', links: [{ rotulo: 'Restaurantes e bares', href: '#para-quem' }, { rotulo: 'Lanchonetes e padarias', href: '#para-quem' }, { rotulo: 'Delivery', href: '#para-quem' }] },
      { titulo: 'Comércio', links: [{ rotulo: 'Comércio e varejo', href: '#para-quem' }, { rotulo: 'Mercados e atacados', href: '#para-quem' }, { rotulo: 'Oficinas', href: '#para-quem' }] },
      { titulo: 'Serviços', links: [{ rotulo: 'Clínicas e salões', href: '#para-quem' }, { rotulo: 'Academias', href: '#para-quem' }, { rotulo: 'Serviços e escritórios', href: '#para-quem' }] },
    ],
  },
  {
    id: 'planos', rotulo: 'Planos',
    card: { img: '/dispositivos-divino.webp', titulo: 'Comece pelo plano certo', texto: 'Celular, tablet e computador. Escolha o plano e contrate direto pelo site.', cta: 'Contratar agora', href: '/contratar', contain: true },
    colunas: [
      { titulo: 'Planos', links: [
        { rotulo: 'Básico', preco: 'R$ 97/mês', href: '#planos' },
        { rotulo: 'Profissional', tag: '1º mês R$ 47', href: '#planos' },
        { rotulo: 'Max', preco: 'R$ 297/mês', href: '#planos' },
        { rotulo: 'Customer', preco: 'sob medida', href: '#planos' },
      ] },
      { titulo: 'Escolher', links: [{ rotulo: 'Comparar os planos', href: '#planos' }, { rotulo: 'Contratar agora', href: '/contratar' }, { rotulo: 'Falar com a equipe', href: '#contato' }] },
    ],
  },
  {
    id: 'ajuda', rotulo: 'Ajuda',
    card: { img: '/divino-assistente-azul.png', titulo: 'Tire as dúvidas com o assistente', texto: 'Pergunte sobre o sistema, os planos e o ponto. Se precisar, ele te passa para a equipe.', cta: 'Abrir o assistente', href: '#chat', contain: true },
    colunas: [
      { titulo: 'Atendimento', links: [{ rotulo: 'Conversar com o assistente', chat: true }, { rotulo: 'Perguntas frequentes', href: '#duvidas' }, { rotulo: 'Fale com a equipe', href: '#contato' }, { rotulo: 'Enviar sugestão', href: '/sugestoes' }] },
      { titulo: 'Conta', links: [{ rotulo: 'Entrar no sistema', href: 'https://admin.divinoerp.com.br/login' }, { rotulo: 'Termos de uso', href: '/docs/termos-de-uso.pdf' }, { rotulo: 'Privacidade', href: '/docs/politica-de-privacidade.pdf' }] },
    ],
  },
]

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
  { icon: 'cart', title: 'Solicitações de compra', text: 'Crie a solicitação e envie ao fornecedor pelo WhatsApp, com a mensagem já escrita.' },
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
  { quote: 'O que mais ajudou foi ver o CMV mudando junto com as notas. Lanço a foto da nota e já vejo o que subiu.', name: 'Giro Certo', role: 'Cliente ERP Divino', logo: '/logos/giro-certo.webp', rating: 5 },
  { quote: 'Sistema simples de usar no celular, e o suporte responde rápido no WhatsApp.', name: 'Allbinotech', role: 'Cliente ERP Divino', logo: '/logos/allbinotech.webp', rating: 5 },
  // Safra da Vila: cliente, autorizou o comentário em nome dela (21/12/2026).
  { quote: 'Os avisos de boleto e PIX que vencem em 24 horas acabaram com as contas atrasadas.', name: 'Safra da Vila', role: 'Cliente ERP Divino', logo: '/logos/safra-da-vila.webp', rating: 5 },
]
// Marcas que usam / confiam no ERP Divino (logos em frontend/public/logos).
export const clientLogos: { name: string; logo: string }[] = [
  { name: 'Divino Mineiro', logo: '/logos/divino-mineiro.webp' },
  { name: 'Safra da Vila', logo: '/logos/safra-da-vila.webp' },
  { name: 'Allbinotech', logo: '/logos/allbinotech.webp' },
  { name: 'Giro Certo', logo: '/logos/giro-certo.webp' },
]

export const steps = [
  { title: 'Fale conosco', text: 'Preencha o formulário de contato no fim da página.' },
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
  personalizado?: string // Customer: no lugar da lista de recursos
  destaque?: boolean
  cta: string
}

export const planos: Plano[] = [
  {
    id: 'basico', nome: 'Básico', preco: '97', usuarios: 'Até 5 usuários', extra: 'Usuário extra: R$ 30/mês',
    descricao: 'Para organizar compras, fornecedores e contas.',
    inclui: [
      'Visão geral com gráficos',
      'Fornecedores, prestadores e categorias',
      'Solicitações e compras',
      'Boletos e PIX com aviso de vencimento em 24 h',
      'Boleto por foto e por PDF (preenche sozinho)',
      'Contas fixas e mural',
      'CMV: custo e preço das mercadorias',
      'Relatórios em Excel e PDF',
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
      'Financeiro e DRE: extratos e resultado do mês',
      'Assistente virtual',
      'Ponto pelo celular + apuração',
      'Ponto facial em 1 tablet',
      'Suporte por e-mail e WhatsApp',
    ],
    cta: 'Contratar o Profissional',
  },
  {
    id: 'max', nome: 'Max', preco: '297', usuarios: 'Até 25 usuários', extra: 'Usuário extra: R$ 20/mês',
    descricao: 'Para equipes maiores: auditoria, ponto sem limite e até 5 tablets.', base: 'Tudo do Profissional, mais:',
    inclui: [
      'Ponto facial em até 5 tablets',
      'Funcionários no ponto ilimitados',
      'Auditoria: quem fez o quê e quando',
      'Suporte prioritário',
      'Implantação acompanhada',
    ],
    cta: 'Contratar o Max',
  },
  {
    id: 'customer', nome: 'Customer', preco: null, usuarios: '5 usuários grátis', extra: 'Pacotes de 25 ou 50 usuários',
    descricao: 'Personalizado para o seu negócio.',
    personalizado: 'Todas as funções são editáveis: o seu plano pode ter menos ou mais do que os outros. Você escolhe só o que a sua empresa usa, e o preço acompanha.',
    inclui: [],
    cta: 'Montar o meu plano',
  },
]

// Tabela "Compare os planos": as mesmas abas e limites da API (tabela planos: modulos, usuarios_inclusos,
// funcionarios_ponto, tablets_ponto, preco_anual, teste_dias). Se um plano ganhar ou perder uma aba, mude aqui.
// v = [Básico, Profissional, Max, Customer]: true = vem no plano, false = não vem, texto = detalhe.
// No Customer, a linha com `cod` mostra quanto a aba soma por mês (preço de lib/montarPlano, o mesmo da API).
type ValorCompara = boolean | string
export type LinhaCompara = { item: string; v: [ValorCompara, ValorCompara, ValorCompara, ValorCompara] }
export type GrupoCompara = { titulo: string; linhas: LinhaCompara[] }

const custo = (cod: string): string => {
  const f = funcoes.find((x) => x.codigo === cod)
  return f ? `+R$ ${f.preco}/mês` : 'Opcional'
}
const aba = (item: string, cod: string, b: boolean, p: boolean, m: boolean): LinhaCompara => ({ item, v: [b, p, m, custo(cod)] })

export const comparaGrupos: GrupoCompara[] = [
  {
    titulo: 'Preço e contratação',
    linhas: [
      { item: 'Mensalidade', v: ['R$ 97', 'R$ 197', 'R$ 297', `A partir de R$ ${BASE_MENSAL}`] },
      { item: '1º mês com desconto', v: [false, 'R$ 47', false, false] },
      { item: 'Plano anual (paga 10 meses, usa 12)', v: ['R$ 970', 'R$ 1.970', 'R$ 2.970', 'Só mensal'] },
      { item: 'Teste grátis', v: [false, false, '7 dias', false] },
    ],
  },
  {
    titulo: 'Usuários',
    linhas: [
      { item: 'Usuários inclusos no plano', v: ['5', '15', '25', `${USUARIOS_GRATIS} grátis`] },
      { item: 'Usuário extra', v: ['R$ 30/mês cada', 'R$ 25/mês cada', 'R$ 20/mês cada', false] },
      { item: 'Pacote de usuários', v: [false, false, false, 'Até 25 (+R$ 79/mês) ou até 50 (+R$ 149/mês)'] },
      { item: 'Cadastro de usuários e convites por e-mail', v: [true, true, true, 'Incluso'] },
      aba('Grupos e perfis (quem vê e edita o quê)', 'GRUPOS', true, true, true),
    ],
  },
  {
    titulo: 'Ponto',
    linhas: [
      aba('Ponto com o rosto + apuração (atrasos, faltas, saldo)', 'PONTO', false, true, true),
      { item: 'Funcionários no ponto', v: [false, 'Até 15', 'Ilimitado', 'Com a aba Ponto'] },
      { item: 'Tablets na entrada', v: [false, '1', 'Até 5', 'Com a aba Ponto'] },
    ],
  },
  {
    titulo: 'Dia a dia da empresa',
    linhas: [
      aba('Visão geral com gráficos', 'DASHBOARD', true, true, true),
      aba('Mural de recados', 'MURAL', true, true, true),
      aba('Tarefas', 'TAREFAS', false, true, true),
      aba('Agenda (tarefas que se repetem)', 'AGENDA', false, true, true),
      aba('Zona de tarefas', 'ZONA_TAREFAS', false, true, true),
      aba('Ranking da equipe', 'RANKING', false, true, true),
    ],
  },
  {
    titulo: 'Equipe',
    linhas: [
      aba('Colaboradores e freelancers', 'COLABORADORES', false, true, true),
      aba('Calendário de escala (folgas e banco de horas)', 'CALENDARIO_ESCALA', false, true, true),
      aba('Motoboys', 'MOTOBOYS', false, true, true),
      aba('Diaristas', 'DIARISTAS', false, true, true),
    ],
  },
  {
    titulo: 'Compras e estoque',
    linhas: [
      aba('Fornecedores e seus produtos', 'FORNECEDORES', true, true, true),
      aba('Prestadores de serviços', 'PRESTADORES_SERVICOS', true, true, true),
      aba('Solicitações e compras (com aprovação)', 'SOLICITACOES', true, true, true),
      aba('Marcas', 'MARCAS', true, true, true),
      aba('CMV: custo e preço das mercadorias', 'CMV', true, true, true),
      aba('Estoque', 'ESTOQUE', false, true, true),
      aba('Inventário', 'INVENTARIO', false, true, true),
      aba('Ficha técnica', 'FICHA_TECNICA', false, true, true),
    ],
  },
  {
    titulo: 'Contas e financeiro',
    linhas: [
      aba('Boletos (leitura por foto e PDF, aviso de vencimento)', 'CONTAS', true, true, true),
      aba('PIX', 'PIX', true, true, true),
      aba('Despesas fixas', 'DESPESAS_FIXAS', true, true, true),
      aba('Financeiro e DRE (extratos e resultado do mês)', 'FINANCEIRO', false, true, true),
      aba('Uso pessoal', 'USO_PESSOAL', false, true, true),
      aba('Relatórios em Excel e PDF', 'RELATORIOS', true, true, true),
    ],
  },
  {
    titulo: 'Gestão do sistema',
    linhas: [
      aba('Configurações', 'CONFIGURACOES', true, true, true),
      aba('Assistente virtual', 'ASSISTENTE', false, true, true),
      aba('Auditoria (quem fez o quê e quando)', 'AUDITORIA', false, false, true),
    ],
  },
  {
    titulo: 'Atendimento',
    linhas: [
      { item: 'Suporte', v: ['E-mail', 'E-mail e WhatsApp', 'Prioritário', 'Suporte VIP: R$ 149/mês'] },
      { item: 'Implantação', v: [false, false, 'Acompanhada', 'Cadastro feito por nós: R$ 349 uma vez'] },
      { item: 'Treinamento da equipe', v: [false, false, false, 'R$ 249 uma vez'] },
    ],
  },
]

export const faq = [
  { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador do celular, do tablet ou do computador. Para o ponto, basta um tablet ou celular com câmera na entrada.' },
  { q: 'O ponto substitui o relógio de ponto homologado?', a: 'O ERP Divino faz o controle de jornada interno: batidas, faltas, atrasos e saldo. Se a sua empresa precisa de ponto eletrônico nos termos da Portaria 671 do MTE, confirme com seu contador antes de trocar o equipamento.' },
  { q: 'O reconhecimento facial é seguro?', a: 'Ele pede o rosto de frente e depois virado, o que barra foto impressa ou na tela de outro celular. O rosto só é cadastrado com o consentimento do funcionário, conforme a LGPD.' },
  { q: 'O sistema emite nota fiscal?', a: 'Não. Ele lê as notas de compra (XML ou foto) para controlar preços e CMV. A emissão continua no sistema que você já usa.' },
  { q: 'Tem fidelidade?', a: 'Não. Você pode cancelar quando quiser e exportar seus dados.' },
]
