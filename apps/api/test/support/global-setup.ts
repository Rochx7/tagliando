import pg from 'pg'

import { createDb, runMigrations } from '../../src/core/db.ts'
import { TEST_DATABASE, testConfig } from './database.ts'

/** Roda uma vez antes de todos os testes: recria o banco e aplica as migrations do zero. */
export default async function setup(): Promise<void> {
  const { database } = testConfig()

  // Não dá para apagar o banco em que se está conectado; `postgres` sempre existe.
  const admin = new pg.Client({ ...database, database: 'postgres' })
  try {
    await admin.connect()
  } catch (cause) {
    throw new Error('Os testes precisam do Postgres. Suba com: docker compose up -d db', { cause })
  }
  await admin.query(`drop database if exists ${TEST_DATABASE} with (force)`)
  await admin.query(`create database ${TEST_DATABASE}`)
  await admin.end()

  const db = createDb(database)
  try {
    await runMigrations(db)
  } finally {
    await db.$client.end()
  }
}
