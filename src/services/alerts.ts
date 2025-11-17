import { api } from '@/services/api'

export type AlertItem = {
  id: string
  title: string
  message: string
  level: 'info' | 'warning' | 'critical'
  created_at: string
}

export async function listAlerts(params?: { skip?: number; limit?: number }) {
  const { data } = await api.get<AlertItem[]>('/alerts', { params })
  return data
}

export async function createAlert(payload: Omit<AlertItem, 'id' | 'created_at'>) {
  const { data } = await api.post<AlertItem>('/alerts', payload)
  return data
}


