import type { FastifyInstance } from 'fastify'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import pg from 'pg'

import type { Config } from './config.ts'

/** Abre o pool de conexões. A conexão real só acontece na primeira consulta. */
export function createDb(config: Config['database']) {
  return drizzle({ client: new pg.Pool(config) })
}

export type Db = ReturnType<typeof createDb>

/** Aplica as migrations pendentes, na ordem. */
export function runMigrations(db: Db): Promise<void> {
  return migrate(db, { migrationsFolder: `${import.meta.dirname}/../../migrations` })
}

declare module 'fastify' {
  interface FastifyInstance {
    db: Db
  }
}

/** Deixa o banco disponível em `app.db` e fecha o pool junto com a API. */
export function registerDb(app: FastifyInstance, config: Config['database']): void {
  const db = createDb(config)

  // Sem este handler, uma conexão ociosa que cai (ex.: o banco reiniciou) derruba a API.
  db.$client.on('error', (error) => app.log.error(error, 'conexão ociosa com o banco caiu'))

  app.decorate('db', db)
  app.addHook('onClose', () => db.$client.end())
}
