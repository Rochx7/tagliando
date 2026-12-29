import { afterAll, beforeEach, expect, test } from 'vitest'

import { users } from '../src/auth/schema.ts'
import { createDb } from '../src/core/db.ts'
import { clearDatabase, testConfig } from './support/database.ts'

const db = createDb(testConfig().database)
const ana = { email: 'ana@exemplo.com', passwordHash: 'hash' }

beforeEach(() => clearDatabase(db))
afterAll(() => db.$client.end())

test('grava um usuário e o banco preenche id e data', async () => {
  await db.insert(users).values(ana)

  const [saved] = await db.select().from(users)

  expect(saved).toMatchObject(ana)
  expect(saved?.id).toMatch(/^[0-9a-f-]{36}$/)
  expect(saved?.createdAt).toBeInstanceOf(Date)
})

test('RN-14: o banco recusa e-mail repetido', async () => {
  await db.insert(users).values(ana)

  // 23505 é o código do Postgres para violação de unicidade.
  await expect(db.insert(users).values(ana)).rejects.toMatchObject({
    cause: { code: '23505', constraint: 'uq_users_email' },
  })
  expect(await db.$count(users)).toBe(1)
})
