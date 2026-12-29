import { defineConfig } from 'drizzle-kit'

// Só gera os arquivos .sql a partir do schema; quem aplica é src/core/migrate.ts.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/*/schema.ts',
  out: './migrations',
})
