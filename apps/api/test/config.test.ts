import { expect, test } from 'vitest'

import { loadConfig } from '../src/core/config.ts'

const env = {
  POSTGRES_USER: 'user',
  POSTGRES_PASSWORD: 'p@ss/word',
  POSTGRES_DB: 'tagliando',
}

test('lê o banco do ambiente e aplica os valores padrão', () => {
  expect(loadConfig({ ...env, POSTGRES_PORT: '5433' }).database).toEqual({
    user: 'user',
    password: 'p@ss/word',
    database: 'tagliando',
    host: 'localhost',
    port: 5433,
  })
})

test('rejeita variável ausente, dizendo qual é', () => {
  expect(() => loadConfig({ ...env, POSTGRES_USER: undefined })).toThrow('POSTGRES_USER')
})

test('rejeita variável vazia', () => {
  expect(() => loadConfig({ ...env, POSTGRES_PASSWORD: '' })).toThrow('POSTGRES_PASSWORD')
})

test('o erro de configuração não expõe a senha', () => {
  let message = ''
  try {
    loadConfig({ ...env, POSTGRES_PORT: 'abc' })
  } catch (error) {
    message = String(error)
  }

  expect(message).toContain('POSTGRES_PORT')
  expect(message).not.toContain(env.POSTGRES_PASSWORD)
})
