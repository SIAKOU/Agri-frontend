import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { listAlerts } from '@/services/alerts'
import { useWebSocket } from '@/hooks/useWebSocket'
import type { AlertItem } from '@/services/alerts'

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([])
  const ws = useWebSocket(['alerts'])

  useEffect(() => {
    listAlerts({ limit: 50 })
      .then(data => {
        // Ensure we're setting an array
        setAlerts(Array.isArray(data) ? data : [])
      })
      .catch(() => setAlerts([]))
  }, [])

  useEffect(() => {
    const wsCurrent = ws.current
    if (!wsCurrent) return
    const onMessage = (evt: MessageEvent) => {
      try {
        const msg = JSON.parse(evt.data)
        if (msg.type === 'alert' && msg.data) {
          setAlerts(prev => {
            // Ensure prev is an array
            const currentAlerts = Array.isArray(prev) ? prev : []
            return [msg.data, ...currentAlerts]
          })
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error)
      }
    }
    wsCurrent.addEventListener('message', onMessage)
    return () => wsCurrent.removeEventListener('message', onMessage)
  }, [ws.current])

  return (
    <AppLayout>
      <div className="container-app py-8">
        <div className="card p-4">
          <h1 className="text-xl font-semibold mb-4">Alertes</h1>
          <ul className="space-y-3">
            {Array.isArray(alerts) && alerts.map((a, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`mt-1 size-2 rounded-full ${a.level === 'critical' ? 'bg-red-500' : a.level === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}/>
                <div>
                  <div className="font-medium">{a.title}</div>
                  <div className="text-sm text-neutral-500">{a.message}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppLayout>
  )
}