import Fastify from 'fastify'

const texto = { type: 'string', pattern: '\\S', maxLength: 100 }
const id = { type: 'integer', minimum: 1, maximum: Number.MAX_SAFE_INTEGER }

function objeto(properties) {
  return { type: 'object', properties, required: Object.keys(properties), additionalProperties: false }
}

export function criarApp(logger = false) {
  const app = Fastify({ logger, ajv: { customOptions: { removeAdditional: false, coerceTypes: false } } })
  // Os parâmetros da URL chegam como texto. Só aceitamos inteiros positivos.
  const parametro = { type: "object", required: ["id"], properties: { id: { type: 'string', pattern: '^[1-9][0-9]{0,14}$' } } }
  const equipes = [
    { id: 1, nome: 'Ferrari', pais: 'Itália' },
    { id: 2, nome: 'McLaren', pais: 'Reino Unido' }
  ]
  const pilotos = [
    { id: 1, nome: 'Charles Leclerc', numero: 16, equipeId: 1 },
    { id: 2, nome: 'Lando Norris', numero: 4, equipeId: 2 }
  ]

  app.get('/', async () => ({ api: 'Fórmula 1', recursos: ['/pilotos', '/equipes'] }))
  app.setErrorHandler((erro, req, reply) => {
    if (erro.validation) {
      return reply.code(400).send({ erro: 'Confira os campos e o identificador.', detalhes: erro.validation })
    }
    if (erro.statusCode && erro.statusCode < 500) return reply.send(erro)
    req.log.error(erro)
    return reply.code(500).send({ erro: 'Erro interno.' })
  })

  function registrar(rota, registros, body, validar, emUso = () => false) {
    let proximoId = Math.max(0, ...registros.map(item => item.id)) + 1
    const detalhe = rota + '/:id'
    const porId = req => registros.find(item => item.id === Number(req.params.id))
    const ausente = reply => reply.code(404).send({ erro: 'Registro não encontrado.' })

    app.get(rota, async () => registros)
    app.get(detalhe, { schema: { params: parametro } }, async (req, reply) => {
      return porId(req) ?? ausente(reply)
    })

    app.post(rota, { schema: { body } }, async (req, reply) => {
      const erro = validar(req.body)
      if (erro) return reply.code(erro.status).send({ erro: erro.mensagem })
      const item = { id: proximoId++, ...req.body, nome: req.body.nome.trim() }
      registros.push(item)
      return reply.code(201).header('Location', rota + '/' + item.id).send(item)
    })

    app.put(detalhe, { schema: { params: parametro, body } }, async (req, reply) => {
      const item = porId(req)
      if (!item) return ausente(reply)
      const erro = validar(req.body, item.id)
      if (erro) return reply.code(erro.status).send({ erro: erro.mensagem })
      return Object.assign(item, req.body, { nome: req.body.nome.trim() })
    })

    app.delete(detalhe, { schema: { params: parametro } }, async (req, reply) => {
      const item = porId(req)
      if (!item) return ausente(reply)
      if (emUso(item.id)) return reply.code(409).send({ erro: 'Transfira ou exclua os pilotos desta equipe primeiro.' })
      registros.splice(registros.indexOf(item), 1)
      return reply.code(204).send()
    })
  }

  registrar('/equipes', equipes, objeto({ nome: texto, pais: texto }), (dados, atual) => {
    if (equipes.some(e => e.id !== atual && e.nome.toLowerCase() === dados.nome.trim().toLowerCase())) {
      return { status: 409, mensagem: 'Equipe já cadastrada.' }
    }
  }, equipeId => pilotos.some(p => p.equipeId === equipeId))

  registrar('/pilotos', pilotos, objeto({
    nome: texto, numero: { type: 'integer', minimum: 1, maximum: 99 }, equipeId: id
  }), (dados, atual) => {
    if (!equipes.some(e => e.id === dados.equipeId)) {
      return { status: 400, mensagem: 'Equipe inexistente.' }
    }
    if (pilotos.some(p => p.id !== atual && p.numero === dados.numero)) {
      return { status: 409, mensagem: 'Número já utilizado por outro piloto.' }
    }
  })
  return app
}
