// node --test server/tests/destino.test.mjs — confere para onde vai cada formulário.
import { test } from 'node:test'
import assert from 'node:assert/strict'
process.env.CONTACT_NO_LISTEN = '1'
process.env.CONTACT_TO = 'contato@divinoerp.com.br'
process.env.CONTACT_TO_VENDAS = 'vendas@divinoerp.com.br, comercial@divinoerp.com.br'
const { destino } = await import('../contato.mjs')

test('demonstração e planos vão para vendas', () => {
  for (const a of ['Quero uma demonstração', 'Plano Básico', 'Plano Profissional', 'Plano Max', 'Plano Customer (personalizado)'])
    assert.deepEqual(destino({ assunto: a, origem: '' }), ['vendas@divinoerp.com.br', 'comercial@divinoerp.com.br'])
})
test('formulário da /pro vai para vendas', () => {
  assert.deepEqual(destino({ assunto: 'Outro assunto', origem: '/pro' }), ['vendas@divinoerp.com.br', 'comercial@divinoerp.com.br'])
})
test('outro assunto vai para contato', () => {
  assert.deepEqual(destino({ assunto: 'Outro assunto', origem: '' }), ['contato@divinoerp.com.br'])
})

test('sugestão: 5 a cada 15 minutos por IP, depois diz quanto falta', async () => {
  const { minutosParaSugerir, LIMITE_SUGESTAO } = await import('../contato.mjs')
  const t0 = 1_000_000_000
  for (let i = 0; i < LIMITE_SUGESTAO; i++) assert.equal(minutosParaSugerir('1.2.3.4', t0 + i * 1000), 0)
  assert.equal(minutosParaSugerir('1.2.3.4', t0 + 60_000), 14)
  assert.equal(minutosParaSugerir('5.6.7.8', t0 + 60_000), 0)
  assert.equal(minutosParaSugerir('1.2.3.4', t0 + 15 * 60_000 + 1), 0)
})
