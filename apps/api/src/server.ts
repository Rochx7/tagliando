import { buildApp } from './app.ts'
import { loadConfig } from './core/config.ts'

const app = await buildApp(loadConfig(process.env), { logger: true })

// Ao parar o container, termina as requisições em andamento e fecha o banco.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => void app.close())
}

await app.listen({ host: process.env.HOST ?? '127.0.0.1', port: 8000 })
