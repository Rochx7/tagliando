import { useEffect, useState } from 'react'

import { getHealth } from '@/shared/api'

/**
 * Página inicial provisória: mostra se a web consegue falar com a API.
 */
export function HomePage() {
  const [message, setMessage] = useState('Consultando a API…')

  useEffect(() => {
    const controller = new AbortController()

    getHealth(controller.signal)
      .then((health) => setMessage(`API: ${health.status}`))
      .catch(() => {
        if (!controller.signal.aborted) setMessage('API indisponível')
      })

    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>FleetPulse</h1>
      <p role="status">{message}</p>
    </main>
  )
}
