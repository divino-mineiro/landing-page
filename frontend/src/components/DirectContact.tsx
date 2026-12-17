import { Mail, MessageCircle } from 'lucide-react'
import { brand } from '../content'

export function DirectContact() {
  const message = encodeURIComponent(`Olá! Gostaria de conhecer o ${brand.name}.`)
  const action = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold'
  return (
    <section id="contato" className="brand-gradient px-5 py-24 text-paper">
      <div className="mx-auto max-w-3xl text-center">
        <img src="/divino-assistente-azul.png" alt="Assistente Divino" width="88" height="88" loading="lazy" className="mx-auto mb-5 size-[88px] object-contain" />
        <h2 className="font-display text-3xl font-semibold sm:text-5xl">Fale com a nossa equipe</h2>
        <p className="mt-6 text-lg">
          Escreva para <a className="font-semibold underline underline-offset-4" href={`mailto:${brand.email}?subject=ERP%20Divino&body=${message}`}>{brand.email}</a>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className={action + ' bg-gold-500 text-white'} href={`mailto:${brand.email}?subject=ERP%20Divino&body=${message}`}><Mail />Enviar e-mail</a>
          {brand.whatsapp && <a className={action + ' border border-white/40'} href={`https://wa.me/${brand.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer"><MessageCircle />Abrir WhatsApp</a>}
        </div>
      </div>
    </section>
  )
}
