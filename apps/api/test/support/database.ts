import { sql } from 'drizzle-orm'

import { loadConfig } from '../../src/core/config.ts'
import type { Db } from '../../src/core/db.ts'

/** Fixo no código: os testes apagam dados e nunca podem apontar para outro banco. */
export const TEST_DATABASE = 'tagliando_test'

/** Configuração da API apontando para o banco de testes. */
export function testConfig() {
  const config = loadConfig(process.env)
  return { ...config, database: { ...config.database, database: TEST_DATABASE } }
}

/** Esvazia as tabelas. Use antes de cada teste que grava dados. */
export async function clearDatabase(db: Db): Promise<void> {
  await db.execute(sql`truncate table users cascade`)
}
