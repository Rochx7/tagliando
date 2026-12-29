import { afterAll, expect, test } from 'vitest'

import { buildApp } from '../src/app.ts'

// O pool só conecta na primeira consulta, então estes testes não precisam de banco.
const app = await buildApp({
  database: { user: 'x', password: 'x', database: 'x', host: 'localhost', port: 5432 },
})

afterAll(() => app.close())

test('GET /health responde ok', async () => {
  const response = await app.inject('/health')

  expect(response.statusCode).toBe(200)
  expect(response.json()).toEqual({ status: 'ok' })
})

test('a documentação OpenAPI descreve o /health', async () => {
  const response = await app.inject('/docs/json')

  expect(response.statusCode).toBe(200)
  expect(response.json()).toHaveProperty(['paths', '/health', 'get'])
})
