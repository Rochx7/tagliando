import { z } from 'zod'

const envSchema = z.object({
  POSTGRES_USER: z.string().min(1),
  POSTGRES_PASSWORD: z.string().min(1),
  POSTGRES_DB: z.string().min(1),
  POSTGRES_HOST: z.string().min(1).default('localhost'),
  POSTGRES_PORT: z.coerce.number().int().positive().default(5432),
})

/** Configuração da API, já validada. */
export interface Config {
  database: {
    user: string
    password: string
    database: string
    host: string
    port: number
  }
}

/**
 * Lê e valida as variáveis de ambiente.
 *
 * O erro cita só o nome da variável, nunca o valor, para a senha não ir ao log.
 */
export function loadConfig(env: NodeJS.ProcessEnv): Config {
  const result = envSchema.safeParse(env)

  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join('.'))
    throw new Error(`Variáveis de ambiente ausentes ou inválidas: ${names.join(', ')}`)
  }

  const { data } = result
  return {
    database: {
      user: data.POSTGRES_USER,
      password: data.POSTGRES_PASSWORD,
      database: data.POSTGRES_DB,
      host: data.POSTGRES_HOST,
      port: data.POSTGRES_PORT,
    },
  }
}
