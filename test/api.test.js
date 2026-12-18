import test from 'node:test'
import assert from 'node:assert/strict'
import { criarApp } from '../src/app.js'

function cliente(t) {
  const app = criarApp()
  t.after(() => app.close())
  return async (method, url, status, payload) => {
    const res = await app.inject({ method, url, payload })
    assert.equal(res.statusCode, status, res.body)
    return res.body ? res.json() : null
  }
}

const piloto = { nome: 'Ana Silva', numero: 31, equipeId: 1 }
const equipe = { nome: 'Veloz', pais: 'Brasil' }

for (const [rota, dados] of [['/pilotos', piloto], ['/equipes', equipe]]) {
  test('CRUD ' + rota, async t => {
    const enviar = cliente(t)
    const novo = await enviar('POST', rota, 201, dados)
    const url = rota + '/' + novo.id
    assert.deepEqual(novo, { ...dados, id: 3 })
    assert.deepEqual(await enviar('GET', url, 200), novo)
    assert.equal((await enviar('GET', rota, 200)).length, 3)
    const alterado = { ...dados, nome: 'Teste' }
    await enviar('PUT', url, 200, alterado)
    assert.deepEqual(await enviar('GET', url, 200), { ...alterado, id: 3 })
    assert.equal(await enviar('DELETE', url, 204), null)
    await enviar('GET', url, 404)
    await enviar('PUT', url, 404, dados)
    await enviar('DELETE', url, 404)
  })
}

test('Validação dos dados e do ID', async t => {
  const enviar = cliente(t)
  for (const campos of [{ numero: 100 }, { nome: ' ' }, { id: 5 }, { equipeId: 999 }, { numero: '7' }]) {
    await enviar('POST', '/pilotos', 400, { ...piloto, ...campos })
  }
  await enviar('GET', '/pilotos/abc', 400)
  await enviar('PUT', '/equipes/1', 400, { nome: 'Teste' })
})

test('Conflitos e transferência de piloto', async t => {
  const enviar = cliente(t)
  await enviar('POST', '/equipes', 409, { ...equipe, nome: ' ferrari ' })
  await enviar('POST', '/pilotos', 409, { ...piloto, numero: 4 })
  await enviar('DELETE', '/equipes/1', 409)
  await enviar('PUT', '/pilotos/1', 409, { ...piloto, numero: 4 })
  await enviar('PUT', '/pilotos/1', 200, { ...piloto, numero: 16, equipeId: 2 })
  await enviar('DELETE', '/equipes/1', 204)
})
