import { Mail, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brand, trial } from '../content'
import { onIntent, type Intent } from '../lib/intent'

export function DirectContact() {
  const [intent, choose] = useState<Intent>('trial')
  useEffect(() => onIntent(choose), [])
  const request = intent === 'trial' ? `testar o ${brand.name} por ${trial.days} dias` : `agendar uma demonstração do ${brand.name}`
  const message = encodeURIComponent(`Olá! Gostaria de ${request}. Como podemos começar?`)
  const action = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold'
  return (
    <section id="contato" className="brand-gradient px-5 py-24 text-paper">
      <div className="mx-auto max-w-3xl text-center">
        <img src="/divino-assistente-azul.png" alt="Assistente Divino" width="88" height="88" loading="lazy" className="mx-auto mb-5 size-[88px] rounded-2xl bg-white p-1 object-contain" />
        <h2 className="font-display text-3xl font-semibold sm:text-5xl">Fale com a nossa equipe</h2>
        <div className="mx-auto my-6 flex max-w-md rounded-xl bg-white/10 p-1">
          {(['trial', 'demo'] as const).map(option => (
            <button key={option} type="button" aria-pressed={intent === option} onClick={() => choose(option)}
              className={`flex-1 rounded-lg px-2 py-3 text-sm font-semibold ${intent === option ? 'bg-white text-ink-950' : ''}`}>
              {option === 'trial' ? `Teste grátis de ${trial.days} dias` : 'Demonstração'}
            </button>
          ))}
        </div>
        {brand.whatsapp || brand.email ? (
          <>
            <p>Para {request}, abra a mensagem e confirme o envio no aplicativo escolhido.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {brand.whatsapp && <a className={action + ' bg-gold-500 text-ink-950'} href={`https://wa.me/${brand.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer"><MessageCircle />Abrir WhatsApp</a>}
              {brand.email && <a className={action + ' border border-white/40'} href={`mailto:${brand.email}?subject=ERP%20Divino&body=${message}`}><Mail />Enviar e-mail</a>}
            </div>
          </>
        ) : <p role="status">O contato comercial está temporariamente indisponível.</p>}
      </div>
    </section>
  )
}
