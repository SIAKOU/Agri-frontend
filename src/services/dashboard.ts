import { api } from '@/services/api'

export async function getOverview() {
  const { data } = await api.get('/dashboard/overview')
  return data as {
    kpis: Record<string, number>
    recent_alerts: any[]
    top_crops: { name: string; production: number; change: number }[]
    weather_summary: { average_temperature: number; rainfall_mm: number; drought_risk: string }
  }
}

export async function getProductionChart(params?: { country?: string; crop?: string; year?: number }) {
  const { data } = await api.get('/dashboard/charts/production', { params })
  return data as { data: { country: string; crop: string; production: number; year: number }[]; total: number }
}

export async function getPriceChart(params?: { country?: string; crop?: string; period?: string }) {
  const { data } = await api.get('/dashboard/charts/prices', { params })
  return data as { data: { date: string; price: number; crop: string }[]; total: number }
}


