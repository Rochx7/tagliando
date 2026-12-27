/** Resposta do endpoint `/health` da API. */
export interface Health {
  status: string
}

/**
 * Consulta a saúde da API.
 *
 * @param signal - Cancela a requisição quando o componente sai da tela.
 * @returns O corpo da resposta de `/health`.
 * @throws Error quando a API responde com status fora de 2xx.
 */
export async function getHealth(signal?: AbortSignal): Promise<Health> {
  const response = await fetch('/api/health', { signal })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return (await response.json()) as Health
}
