// Páginas /para-quem/<negócio>: uma para cada item do menu "Para quem é" (Alimentação, Comércio e Serviços são só os títulos).
// Cada página fala com o dono daquele negócio: por que o ERP Divino ajuda ele.
// Só cita o que o sistema faz de verdade (as abas de lib/montarPlano). Qualquer empresa com equipe pode usar.
export type Icone = 'ponto' | 'escala' | 'tarefas' | 'cmv' | 'ficha' | 'estoque' | 'motoboy' | 'diarista' | 'contas' | 'compras' | 'perfis' | 'auditoria' | 'mural' | 'dre' | 'pix' | 'ranking' | 'prestadores' | 'marcas'
export type Dor = { icone: Icone; dor: string; solucao: string }
export type Momento = { quando: string; texto: string }
export type Negocio = {
  slug: string
  grupo: 'Alimentação' | 'Comércio' | 'Serviços'
  nome: string
  /** "no seu restaurante", "na sua academia"... */
  noSeu: string
  titulo: string
  intro: string
  /** Foto do sistema em uso nesse tipo de negócio (topo da página): /segmentos/<slug>.webp. */
  imagemAlt: string
  /** Aviso honesto sobre o que fica fora do ERP (ex.: agenda de clientes). */
  observacao?: string
  dores: Dor[]
  dia: Momento[]
  abas: string[]
  plano: { nome: 'Básico' | 'Profissional' | 'Max' | 'Customer'; motivo: string }
}

export const negocios: Negocio[] = [
  {
    slug: 'restaurantes-e-bares', imagemAlt: 'Atendente confere as tarefas de abertura no tablet enquanto o cozinheiro finaliza um prato', grupo: 'Alimentação', nome: 'Restaurantes e bares', noSeu: 'no seu restaurante',
    titulo: 'Seu restaurante funcionando bem mesmo quando você não está',
    intro: 'Cozinha, salão e bar com gente em turnos, fornecedor mudando preço toda semana e um fechamento que não pode falhar. O ERP Divino nasceu dentro de um restaurante em operação para resolver exatamente isso.',
    dores: [
      { icone: 'ponto', dor: 'Quem chegou atrasado ontem?', solucao: 'Ponto com o rosto no tablet da entrada. Atrasos, faltas e saldo de horas saem prontos, sem planilha.' },
      { icone: 'escala', dor: 'Sexta à noite sem gente suficiente', solucao: 'Calendário de escala com folgas, feriados e banco de horas. O fim de semana cheio fica planejado antes de chegar.' },
      { icone: 'tarefas', dor: 'A câmara fria ficou aberta de novo', solucao: 'Checklists de abertura e fechamento que se repetem sozinhos, concluídos com foto de quem fez.' },
      { icone: 'cmv', dor: 'O prato ainda dá lucro?', solucao: 'Lance a nota por XML, foto ou PDF e veja quando a carne, o óleo ou a bebida subiram de preço em cada fornecedor.' },
      { icone: 'ficha', dor: 'O cozinheiro novo faz diferente', solucao: 'Ficha técnica com fotos e vídeos do preparo, ligada à tarefa: o prato sai igual em qualquer turno.' },
      { icone: 'dre', dor: 'Fim do mês sem saber o resultado', solucao: 'Boletos com aviso de vencimento, despesas fixas e o DRE mostrando lucro ou prejuízo do mês.' },
    ],
    dia: [
      { quando: 'Antes de abrir', texto: 'A equipe bate o ponto no tablet e o checklist de abertura aparece no celular de cada um.' },
      { quando: 'Durante o serviço', texto: 'Os pedidos de compra chegam para você aprovar e o Mural avisa a equipe sobre o prato do dia.' },
      { quando: 'No fechamento', texto: 'Limpeza, gás e câmara fria conferidos com foto antes de apagar a luz.' },
      { quando: 'No fim do mês', texto: 'Horas de cada funcionário, contas pagas e o resultado do mês prontos para você.' },
    ],
    abas: ['Ponto', 'Calendário de escala', 'Tarefas', 'Agenda', 'CMV', 'Ficha técnica', 'Estoque', 'Boletos', 'Financeiro e DRE'],
    plano: { nome: 'Profissional', motivo: 'Tem ponto para até 15 funcionários, estoque, ficha técnica e DRE. Com mais gente no ponto, o Max não tem limite.' },
  },
  {
    slug: 'lanchonetes-e-padarias', imagemAlt: 'Padeiro trabalha enquanto o tablet mostra a farinha de trigo com estoque baixo', grupo: 'Alimentação', nome: 'Lanchonetes e padarias', noSeu: 'na sua padaria ou lanchonete',
    titulo: 'Produção no horário, receita sempre igual e compra sem desperdício',
    intro: 'A padaria começa de madrugada e a lanchonete não para no almoço. Com o ERP Divino a produção segue a receita, o estoque avisa antes de faltar e você enxerga o custo de cada insumo.',
    dores: [
      { icone: 'ficha', dor: 'Cada um faz o pão de um jeito', solucao: 'Ficha técnica com o passo a passo, fotos e vídeos. Quem entra hoje faz igual a quem está há anos.' },
      { icone: 'tarefas', dor: 'A produção depende de você lembrar', solucao: 'As tarefas da produção se repetem sozinhas todo dia, cada uma com responsável e foto de conclusão.' },
      { icone: 'estoque', dor: 'A farinha acabou no meio da semana', solucao: 'Estoque com o saldo de cada produto e contagens de inventário feitas no celular.' },
      { icone: 'compras', dor: 'Compras feitas sem ninguém saber', solucao: 'Pedidos de compra com aprovação: fica registrado quem pediu, de qual fornecedor e por quanto.' },
      { icone: 'cmv', dor: 'A margarina subiu e ninguém viu', solucao: 'Com a nota lançada, o CMV mostra a evolução do preço de cada insumo por fornecedor.' },
      { icone: 'ponto', dor: 'Turno da madrugada sem controle', solucao: 'Ponto com o rosto e banco de horas para quem começa antes do sol nascer.' },
    ],
    dia: [
      { quando: 'De madrugada', texto: 'O padeiro bate o ponto e as tarefas da fornada do dia já estão esperando no celular.' },
      { quando: 'De manhã', texto: 'A reposição do balcão vira tarefa, e quem fez marca como concluída com foto.' },
      { quando: 'À tarde', texto: 'O pedido de farinha e fermento chega para você aprovar antes de faltar.' },
      { quando: 'No fim do mês', texto: 'CMV, contas pagas e o resultado do mês num lugar só.' },
    ],
    abas: ['Ficha técnica', 'Agenda', 'Tarefas', 'Estoque', 'Inventário', 'Solicitações e compras', 'CMV', 'Ponto'],
    plano: { nome: 'Profissional', motivo: 'Junta ficha técnica, estoque, inventário, ponto e as tarefas da produção.' },
  },
  {
    slug: 'delivery', imagemAlt: 'Gerente da pizzaria confere os boletos no notebook enquanto o motoboy sai com o pedido', grupo: 'Alimentação', nome: 'Delivery', noSeu: 'no seu delivery',
    titulo: 'Entregadores, cozinha e custos sob controle no delivery',
    intro: 'No delivery a margem é apertada e os entregadores estão sempre na rua. O ERP Divino registra a jornada de cada motoboy, fecha a semana de pagamento e mostra quanto custa cada insumo.',
    dores: [
      { icone: 'motoboy', dor: 'Quanto pagar cada motoboy na sexta?', solucao: 'Jornadas dos motoboys registradas e o fechamento da semana pronto para pagar.' },
      { icone: 'diarista', dor: 'Reforço só no fim de semana', solucao: 'Escala e pagamento dos diaristas que vêm para o pico, sem caderno.' },
      { icone: 'cmv', dor: 'Com a taxa do aplicativo, cada centavo conta', solucao: 'O CMV mostra o custo de cada insumo pela nota e avisa quando o fornecedor subiu o preço.' },
      { icone: 'tarefas', dor: 'Pedido saindo sem conferência', solucao: 'Checklist antes do pico (embalagens, molhos, bebidas) concluído com foto.' },
      { icone: 'pix', dor: 'PIX de todo mundo misturado', solucao: 'PIX e boletos registrados, com aviso antes de vencer.' },
      { icone: 'ranking', dor: 'Equipe sem motivação', solucao: 'Ranking com os pontos de cada um pelas tarefas concluídas.' },
    ],
    dia: [
      { quando: 'Antes do pico', texto: 'A equipe bate o ponto e confere o checklist da cozinha e das embalagens.' },
      { quando: 'No pico', texto: 'Cada motoboy tem a jornada registrada, sem anotação em papel.' },
      { quando: 'No fechamento da semana', texto: 'O pagamento de motoboys e diaristas sai pronto, com o histórico de cada um.' },
      { quando: 'No fim do mês', texto: 'O DRE mostra se o delivery deu lucro depois de todos os custos.' },
    ],
    abas: ['Motoboys', 'Diaristas', 'CMV', 'Tarefas', 'Ranking', 'PIX', 'Boletos', 'Ponto'],
    plano: { nome: 'Profissional', motivo: 'Tem Motoboys, Diaristas, CMV, ponto e tarefas. Se precisar de menos, monte o seu no Customer.' },
  },
  {
    slug: 'comercio-e-varejo', imagemAlt: 'Dupla da loja confere a escala da equipe no computador do caixa', grupo: 'Comércio', nome: 'Comércio e varejo', noSeu: 'na sua loja',
    titulo: 'Loja arrumada, estoque certo e contas em dia',
    intro: 'Loja aberta o dia todo, equipe revezando e fornecedor cobrando. O ERP Divino organiza a rotina por trás do balcão para você não precisar estar lá o tempo todo.',
    dores: [
      { icone: 'tarefas', dor: 'Vitrine e reposição dependem de você lembrar', solucao: 'Cada rotina vira tarefa com responsável, prazo e foto de quem fez. A Zona de tarefas deixa a equipe pegar o que está livre.' },
      { icone: 'escala', dor: 'Loja aberta 12 horas com revezamento', solucao: 'Escala com folgas e feriados e ponto pelo rosto para cada turno.' },
      { icone: 'contas', dor: 'O boleto do fornecedor venceu', solucao: 'Tire foto do boleto: o sistema lê os dados e avisa antes do vencimento.' },
      { icone: 'estoque', dor: 'O produto acabou e ninguém viu', solucao: 'Saldo de cada produto e inventário feito no celular, direto na prateleira.' },
      { icone: 'compras', dor: 'Compra feita sem aprovação', solucao: 'Pedidos de compra que só seguem depois que o responsável aprova.' },
      { icone: 'mural', dor: 'Recado perdido no grupo do WhatsApp', solucao: 'O Mural leva o aviso para toda a equipe ou só para quem você escolher.' },
    ],
    dia: [
      { quando: 'Na abertura', texto: 'Quem chega bate o ponto e encontra o checklist de abertura da loja.' },
      { quando: 'Durante o dia', texto: 'A reposição aparece na Zona de tarefas e o primeiro livre aceita e conclui com foto.' },
      { quando: 'No fechamento', texto: 'Vitrine, luzes e portas conferidas com foto antes de sair.' },
      { quando: 'No fim do mês', texto: 'Boletos pagos, despesas fixas e o resultado do mês prontos.' },
    ],
    abas: ['Tarefas', 'Zona de tarefas', 'Ponto', 'Calendário de escala', 'Estoque', 'Inventário', 'Boletos', 'Solicitações e compras', 'Mural'],
    plano: { nome: 'Profissional', motivo: 'Tem ponto, escala, estoque, inventário e as tarefas da loja.' },
  },
  {
    slug: 'mercados-e-atacados', imagemAlt: 'Comprador vê no celular a variação de preço do tomate e da cebola no CMV', grupo: 'Comércio', nome: 'Mercados e atacados', noSeu: 'no seu mercado',
    titulo: 'Muitos fornecedores, muitas notas e o preço sob controle',
    intro: 'No mercado, o lucro está em comprar bem e não perder mercadoria. O ERP Divino compara o preço de cada fornecedor nota a nota, organiza o inventário e mostra quem mexeu em quê.',
    dores: [
      { icone: 'cmv', dor: 'Qual fornecedor vende mais barato?', solucao: 'Lance a nota e acompanhe a evolução dos preços por fornecedor, produto e marca.' },
      { icone: 'marcas', dor: 'A mesma mercadoria em marcas diferentes', solucao: 'Cadastro de marcas para comparar o preço da mesma mercadoria em cada uma.' },
      { icone: 'estoque', dor: 'Inventário que toma o fim de semana', solucao: 'Contagens de inventário no celular, por corredor, com o saldo atualizado.' },
      { icone: 'compras', dor: 'Compra grande sem aprovação', solucao: 'Pedidos de compra com aprovação e histórico de quem pediu o quê.' },
      { icone: 'auditoria', dor: 'Quem alterou esse cadastro?', solucao: 'A Auditoria guarda o histórico de quem fez o quê e quando.' },
      { icone: 'perfis', dor: 'Funcionário vendo o financeiro', solucao: 'Grupos e perfis definem o que cada pessoa pode ver e editar.' },
    ],
    dia: [
      { quando: 'No recebimento', texto: 'A nota do fornecedor é lançada pelo XML e os preços ficam registrados.' },
      { quando: 'Nos corredores', texto: 'Reposição e conferência de validade viram tarefas com responsável e foto.' },
      { quando: 'No escritório', texto: 'Os boletos dos fornecedores ficam organizados, com aviso antes de vencer.' },
      { quando: 'No fim do mês', texto: 'Relatórios em Excel e PDF e o resultado do mês no DRE.' },
    ],
    abas: ['CMV', 'Fornecedores', 'Marcas', 'Estoque', 'Inventário', 'Solicitações e compras', 'Auditoria', 'Relatórios', 'Boletos'],
    plano: { nome: 'Max', motivo: 'Traz a Auditoria, ponto sem limite de funcionários e até 5 tablets para uma equipe grande.' },
  },
  {
    slug: 'oficinas', imagemAlt: 'Mecânica abre a solicitação de compra de pastilhas de freio no notebook', grupo: 'Comércio', nome: 'Oficinas', noSeu: 'na sua oficina',
    titulo: 'Peças, serviços e equipe da oficina organizados',
    intro: 'Peça que some, serviço terceirizado sem registro e mecânico sem saber o que fazer primeiro. O ERP Divino organiza o estoque, os prestadores e o trabalho de cada um.',
    dores: [
      { icone: 'estoque', dor: 'Peça que some do estoque', solucao: 'Saldo de peças e materiais e contagens de inventário no celular.' },
      { icone: 'prestadores', dor: 'Torneiro, retífica, eletricista...', solucao: 'Cadastro dos prestadores de serviço que você chama, num lugar só.' },
      { icone: 'tarefas', dor: 'Qual mecânico está com qual serviço?', solucao: 'Cada serviço vira tarefa com responsável e prazo, do pendente ao finalizado.' },
      { icone: 'cmv', dor: 'A autopeça subiu de preço', solucao: 'Fornecedores e seus produtos, com o preço de cada compra pela nota.' },
      { icone: 'ponto', dor: 'Hora extra sem controle', solucao: 'Ponto com o rosto e banco de horas de cada mecânico.' },
      { icone: 'contas', dor: 'Boleto de autopeça esquecido', solucao: 'Boletos lidos por foto, com aviso antes do vencimento.' },
    ],
    dia: [
      { quando: 'Na abertura', texto: 'Os mecânicos batem o ponto e os serviços do dia já estão distribuídos como tarefas.' },
      { quando: 'Durante o dia', texto: 'Precisou de peça? O pedido de compra chega para você aprovar.' },
      { quando: 'Serviço terceirizado', texto: 'O prestador certo está no cadastro, com o contato à mão.' },
      { quando: 'No fim do mês', texto: 'Estoque contado, contas pagas e o resultado do mês.' },
    ],
    abas: ['Tarefas', 'Estoque', 'Inventário', 'Fornecedores', 'Prestadores de serviços', 'Solicitações e compras', 'Ponto', 'Boletos'],
    plano: { nome: 'Profissional', motivo: 'Tem estoque, inventário, ponto e tarefas. Para algo mais enxuto, monte o seu no Customer.' },
  },
  {
    slug: 'clinicas-e-saloes', imagemAlt: 'Barbeiro organiza as máquinas enquanto o tablet mostra o inventário', grupo: 'Serviços', nome: 'Clínicas e salões', noSeu: 'na sua clínica ou salão',
    titulo: 'Profissionais na escala certa e materiais sempre à mão',
    intro: 'Profissionais em horários diferentes, produto que acaba no meio do atendimento e contas fixas altas. O ERP Divino cuida da equipe e da gestão por trás do atendimento.',
    observacao: 'A agenda de horários dos clientes continua no sistema que você já usa. O ERP Divino cuida da equipe, das compras e das contas.',
    dores: [
      { icone: 'escala', dor: 'Cada profissional num horário', solucao: 'Escala com folgas e feriados e ponto pelo rosto de cada profissional.' },
      { icone: 'estoque', dor: 'O produto acabou no meio do atendimento', solucao: 'Estoque de produtos e materiais, com pedido de compra antes de faltar.' },
      { icone: 'tarefas', dor: 'Limpeza das salas sem conferência', solucao: 'Limpeza das salas e dos equipamentos como tarefa recorrente, concluída com foto.' },
      { icone: 'contas', dor: 'Aluguel, energia, água...', solucao: 'Despesas fixas que se repetem sozinhas e boletos com aviso antes de vencer.' },
      { icone: 'dre', dor: 'O mês deu lucro?', solucao: 'Extratos e DRE mostram o resultado do mês e onde o dinheiro foi parar.' },
      { icone: 'mural', dor: 'Aviso que não chega em todo mundo', solucao: 'O Mural leva o recado para toda a equipe ou só para quem você escolher.' },
    ],
    dia: [
      { quando: 'Antes de abrir', texto: 'A equipe bate o ponto e a limpeza das salas aparece como tarefa do dia.' },
      { quando: 'Durante o dia', texto: 'O produto está acabando? O pedido de compra chega para você aprovar.' },
      { quando: 'No fechamento', texto: 'Equipamentos e salas conferidos com foto.' },
      { quando: 'No fim do mês', texto: 'Contas pagas, horas de cada profissional e o resultado do mês.' },
    ],
    abas: ['Ponto', 'Calendário de escala', 'Estoque', 'Inventário', 'Solicitações e compras', 'Agenda', 'Despesas fixas', 'Boletos', 'Financeiro e DRE', 'Mural'],
    plano: { nome: 'Profissional', motivo: 'Tem ponto, escala, estoque, tarefas e o DRE.' },
  },
  {
    slug: 'academias', imagemAlt: 'Funcionário da academia registra a entrada pelo rosto no tablet da parede', grupo: 'Serviços', nome: 'Academias', noSeu: 'na sua academia',
    titulo: 'Professores na escala, aparelhos cuidados e contas em dia',
    intro: 'A academia abre cedo, fecha tarde e depende de professores, recepção e aparelhos funcionando. O ERP Divino cuida da equipe, da manutenção e das contas para você focar nos alunos.',
    observacao: 'Matrículas e mensalidades dos alunos continuam no sistema da academia. O ERP Divino cuida da equipe e da gestão por trás.',
    dores: [
      { icone: 'escala', dor: 'Das 6h às 22h, quem cobre cada turno?', solucao: 'Escala de professores e recepção com folgas, feriados e banco de horas.' },
      { icone: 'ponto', dor: 'Professor que chega atrasado', solucao: 'Ponto com o rosto no tablet da entrada, com atrasos e faltas prontos.' },
      { icone: 'tarefas', dor: 'Aparelho quebrado parado por semanas', solucao: 'Manutenção e revisão dos aparelhos como tarefas recorrentes, concluídas com foto.' },
      { icone: 'tarefas', dor: 'Vestiário sem limpeza', solucao: 'Checklist de limpeza dos vestiários concluído com foto de quem fez.' },
      { icone: 'contas', dor: 'Energia e aluguel pesando', solucao: 'Despesas fixas, boletos com aviso e o DRE do mês.' },
      { icone: 'ranking', dor: 'Equipe desmotivada', solucao: 'Ranking pelas tarefas concluídas e Mural com os avisos para todos.' },
    ],
    dia: [
      { quando: 'Às 6h', texto: 'O primeiro professor bate o ponto e confere a abertura da academia.' },
      { quando: 'Durante o dia', texto: 'A revisão da esteira ou do leg press aparece como tarefa para quem está de plantão.' },
      { quando: 'À noite', texto: 'Limpeza dos vestiários e fechamento conferidos com foto.' },
      { quando: 'No fim do mês', texto: 'Horas da equipe, contas pagas e o resultado do mês.' },
    ],
    abas: ['Ponto', 'Calendário de escala', 'Agenda', 'Tarefas', 'Ranking', 'Mural', 'Despesas fixas', 'Boletos', 'Financeiro e DRE'],
    plano: { nome: 'Profissional', motivo: 'Tem ponto para até 15 pessoas, escala, tarefas e DRE. Com equipe maior, o Max não tem limite no ponto.' },
  },
  {
    slug: 'servicos-e-escritorios', imagemAlt: 'Equipe de escritório com o aviso de reunião fixado no Mural', grupo: 'Serviços', nome: 'Serviços e escritórios', noSeu: 'no seu escritório',
    titulo: 'Prazos, equipe e contas do escritório num lugar só',
    intro: 'Em escritórios e empresas de serviço, o que pesa são os prazos e as obrigações que se repetem. O ERP Divino distribui o trabalho, lembra do que é todo mês e organiza as contas.',
    dores: [
      { icone: 'tarefas', dor: 'Prazos que escapam', solucao: 'Cada demanda vira tarefa com responsável e prazo, do pendente ao finalizado.' },
      { icone: 'tarefas', dor: 'Demanda nova sem dono', solucao: 'A Zona de tarefas deixa a tarefa aberta para quem estiver livre aceitar.' },
      { icone: 'escala', dor: 'Rotinas que se repetem toda semana', solucao: 'A Agenda cria sozinha as tarefas recorrentes, semanais ou de datas específicas.' },
      { icone: 'prestadores', dor: 'Freelancers e prestadores espalhados', solucao: 'Colaboradores, freelancers e prestadores de serviço cadastrados num lugar só.' },
      { icone: 'contas', dor: 'Conta paga em dobro ou esquecida', solucao: 'Boletos, PIX e despesas fixas organizados, com aviso antes de vencer.' },
      { icone: 'perfis', dor: 'Todo mundo vendo tudo', solucao: 'Grupos e perfis: cada função vê e edita só o que precisa.' },
    ],
    dia: [
      { quando: 'Segunda de manhã', texto: 'As tarefas da semana já estão distribuídas, cada uma com responsável e prazo.' },
      { quando: 'Durante a semana', texto: 'Demanda nova entra na Zona de tarefas e alguém da equipe aceita.' },
      { quando: 'Toda semana', texto: 'A Agenda cria sozinha as tarefas que se repetem e os boletos avisam antes de vencer.' },
      { quando: 'No fim do mês', texto: 'O Ranking mostra quem mais entregou e as contas do mês estão em dia.' },
    ],
    abas: ['Tarefas', 'Zona de tarefas', 'Agenda', 'Ranking', 'Colaboradores', 'Prestadores de serviços', 'Boletos', 'Despesas fixas', 'Mural'],
    plano: { nome: 'Customer', motivo: 'Monte só com as abas que o escritório usa, a partir de R$ 35/mês. Se quiser ponto e DRE também, o Profissional já traz tudo.' },
  },
]

export const negocioPorCaminho = (path: string) => negocios.find((n) => path === `/para-quem/${n.slug}`)
