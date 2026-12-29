import { migrate } from 'drizzle-orm/node-postgres/migrator'

import { loadConfig } from './config.ts'
import { createDb } from './db.ts'

// Aplica as migrations pendentes. Roda por comando, e não ao iniciar a API, para
// que uma mudança no banco seja sempre uma ação consciente.
const db = createDb(loadConfig(process.env).database)

try {
  await migrate(db, { migrationsFolder: `${import.meta.dirname}/../../migrations` })
  console.log('Migrations aplicadas.')
} finally {
  await db.$client.end()
}
