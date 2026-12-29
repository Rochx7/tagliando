import { existsSync } from 'node:fs'

import { defineConfig } from 'vitest/config'

// Na sua máquina, a conexão vem do .env da raiz; no CI, das variáveis do job.
const envFile = `${import.meta.dirname}/../../.env`
if (existsSync(envFile)) process.loadEnvFile(envFile)

export default defineConfig({
  test: {
    globalSetup: './test/support/global-setup.ts',
    // Os arquivos dividem o mesmo banco; em paralelo, um apagaria os dados do outro.
    fileParallelism: false,
  },
})
