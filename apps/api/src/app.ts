import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import Fastify, { type FastifyServerOptions } from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

import type { Config } from './core/config.ts'
import { registerDb } from './core/db.ts'

/** Monta a API sem abrir porta, para que os testes possam usá-la direto. */
export async function buildApp(config: Config, options: FastifyServerOptions = {}) {
  const app = Fastify(options).withTypeProvider<ZodTypeProvider>()

  // O mesmo schema Zod valida a entrada, filtra a resposta e gera a documentação.
  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)

  registerDb(app, config.database)

  // Precisa vir antes das rotas para enxergá-las.
  await app.register(swagger, {
    openapi: { info: { title: 'Tagliando API', version: '0.1.0' } },
    transform: jsonSchemaTransform,
  })
  await app.register(swaggerUi, { routePrefix: '/docs' })

  app.get('/health', { schema: { response: { 200: z.object({ status: z.string() }) } } }, () => ({
    status: 'ok',
  }))

  return app
}
