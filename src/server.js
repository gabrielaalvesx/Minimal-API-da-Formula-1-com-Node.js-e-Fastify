import { criarApp } from './app.js'

const app = criarApp(true)
try {
  await app.listen({ host: '127.0.0.1', port: Number(process.env.PORT ?? 3333) })
} catch (erro) {
  app.log.error(erro)
  process.exitCode = 1
}
