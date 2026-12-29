import { afterAll, expect, test } from 'vitest'

import { buildApp } from '../src/app.ts'
import { testConfig } from './support/database.ts'

const app = await buildApp(testConfig())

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
