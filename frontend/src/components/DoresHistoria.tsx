import {
  ArrowRight, Camera, ClipboardList, FileSpreadsheet, FileWarning, MessageSquareWarning, Repeat, ShoppingCart, Smartphone, TrendingUp, type LucideIcon,
} from 'lucide-react'

/**
 * Dores reais de quem toca uma operação, cada uma com o que o sistema faz hoje (conferido no código do ERP).
 * E a história de como o ERP Divino nasceu no Divino Mineiro, contada pelo que o Tiago passou.
 */
const dores: { icone: LucideIcon; dor: string; resposta: string }[] = [
  { icone: MessageSquareWarning, dor: 'O recado importante se perde no grupo do WhatsApp', resposta: 'No Mural, o aviso vai para toda a equipe ou só para quem precisa, e fica guardado no sistema.' },
  { icone: FileSpreadsheet, dor: 'O controle mora numa planilha que só uma pessoa entende', resposta: 'Tudo num lugar só, no celular, no tablet e no computador, e cada pessoa vê só o que pode.' },
  { icone: ClipboardList, dor: 'Ponto no caderno e discussão no fim do mês', resposta: 'Ponto pelo rosto no tablet da entrada, com apuração, escala e banco de horas.' },
  { icone: Camera, dor: 'A limpeza "foi feita", mas ninguém viu', resposta: 'A tarefa só conclui com foto, e o gestor aprova ou devolve para refazer.' },
  { icone: Repeat, dor: 'A mesma rotina esquecida toda semana', resposta: 'A agenda cria as tarefas que se repetem sozinha, nos dias que você escolher.' },
  { icone: TrendingUp, dor: 'O fornecedor aumenta o preço e ninguém percebe', resposta: 'A foto da nota mostra na hora o que subiu e o que baixou desde a última compra.' },
  { icone: ShoppingCart, dor: 'Compra feita sem ninguém autorizar', resposta: 'A solicitação de compra começa aguardando a aprovação do gestor.' },
  { icone: FileWarning, dor: 'O boleto vence esquecido na gaveta', resposta: 'O boleto é lido por foto, e o sino do sistema avisa quando um deles vence.' },
  { icone: Smartphone, dor: 'Nada anda se o dono não estiver na loja', resposta: 'A visão geral mostra pagamentos, compras e tarefas no celular, de onde você estiver.' },
]

export function Dores() {
  return (
    <section id="dores" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-sm font-bold text-gold-500">Isso acontece na sua empresa?</p>
        <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">O dia a dia que cansa, e o que muda com o ERP Divino</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-700">Problemas que a gente viveu no balcão e na cozinha. Cada um tem uma tela no sistema para resolver.</p>
      </div>
      <ul className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {dores.map(({ icone: Icone, dor, resposta }) => (
          <li key={dor} className="group flex flex-col rounded-3xl border border-[#f1e6db] bg-[#fffaf6] p-6 transition-shadow hover:shadow-[0_22px_45px_-25px_rgba(184,80,15,.55)]">
            <span className="grid size-11 place-items-center rounded-2xl bg-white text-[#e8701c] shadow-[0_10px_22px_-14px_rgba(184,80,15,.7)]"><Icone className="size-5" /></span>
            <p className="mt-4 text-[17px] font-extrabold leading-snug text-ink-900">{dor}</p>
            <p className="mt-3 flex gap-2 text-[15px] leading-relaxed text-ink-700">
              <ArrowRight className="mt-1 size-4 shrink-0 text-gold-500" />{resposta}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Foto do fundador: coloque o arquivo em /public e o caminho aqui (ex.: '/tiago-divino-mineiro.webp'). Vazio mostra as marcas. */
const FOTO_FUNDADOR = '/tiago-diniz.webp'

const linhaDoTempo = [
  { quando: 'O começo', texto: 'O Tiago cria o Divino Mineiro, um restaurante.' },
  { quando: '4 anos de operação', texto: 'O dia a dia da equipe tocado à mão, com muito tempo e energia gastos em controle.' },
  { quando: 'Início de 2026', texto: 'Ele começa a montar processos de gestão e vê a falta de um gerente virtual.' },
  { quando: 'Hoje', texto: 'Esse gerente virou o ERP Divino, usado todo dia no próprio Divino Mineiro.' },
]

export function Historia() {
  return (
    <section id="historia" className="overflow-hidden bg-[#fff8f2] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_30%_30%,#ffd9b0,transparent_65%)]" aria-hidden />
          {FOTO_FUNDADOR ? (
            <figure className="relative">
              <img src={FOTO_FUNDADOR} alt="Tiago Diniz, fundador do Divino Mineiro e criador do ERP Divino" width="898" height="1350" loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] bg-white object-cover object-top shadow-[0_30px_60px_-30px_rgba(14,31,58,.5)]" />
              <figcaption className="absolute -bottom-5 left-1/2 flex w-[88%] -translate-x-1/2 items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_40px_-18px_rgba(14,31,58,.55)] ring-1 ring-[#f1e6db]">
                <img src="/logos/divino-mineiro.webp" alt="" aria-hidden width="150" height="150" className="size-12 shrink-0 rounded-full object-cover" />
                <span className="leading-tight">
                  <b className="block text-ink-900">Tiago Diniz</b>
                  <span className="text-sm text-ink-500">Fundador do Divino Mineiro e criador do ERP Divino</span>
                </span>
              </figcaption>
            </figure>
          ) : (
            <div className="relative grid gap-5 rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-30px_rgba(14,31,58,.45)]">
              <div className="flex items-center gap-4">
                <img src="/logos/divino-mineiro.webp" alt="Divino Mineiro" width="150" height="150" className="size-20 rounded-full object-cover ring-1 ring-[#f1e6db]" />
                <ArrowRight className="size-6 text-gold-500" />
                <img src="/divino-assistente-laranja.png" alt="" aria-hidden className="size-20 object-contain" />
              </div>
              <p className="lp-h text-2xl leading-snug text-ink-900">Do restaurante para o sistema que cuida da rotina por você.</p>
              <p className="text-sm text-ink-500">Divino Mineiro, onde o ERP Divino nasceu e é usado todos os dias.</p>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-bold text-gold-500">Nossa história</p>
          <h2 className="lp-h mt-2 text-3xl leading-tight text-balance sm:text-[2.6rem] grad-text">Nasceu dentro de um restaurante, da dor de quem toca um</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700">
            <p>O ERP Divino começou no <b className="text-ink-900">Divino Mineiro</b>, o restaurante do Tiago Diniz. Depois de 4 anos à frente da operação, no início de 2026, ele começou a criar processos de gestão para o dia a dia.</p>
            <p>Foi aí que viu a necessidade de um <b className="text-ink-900">gerente virtual</b>. Ele idealizou, criou, e hoje esse gerente é o ERP Divino: o tempo e a energia que iam embora no controle manual agora estão num lugar só.</p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {linhaDoTempo.map((l, i) => (
              <li key={l.quando} className="relative rounded-2xl bg-white p-4 shadow-[0_14px_30px_-20px_rgba(184,80,15,.55)]">
                <span className="grid size-7 place-items-center rounded-full bg-gold-500 text-xs font-extrabold text-white">{i + 1}</span>
                <p className="mt-2 text-sm font-extrabold text-ink-900">{l.quando}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{l.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
