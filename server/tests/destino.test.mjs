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
