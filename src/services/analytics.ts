import { api } from '@/services/api'

export async function getProductionReports(params?: { country?: string; year?: number }) {
  const { data } = await api.get('/analytics/reports/production', { params })
  return data as { summary: any; data: any[] }
}

export async function getPriceTrends(params: { crop: string; period?: string }) {
  const { data } = await api.get('/analytics/trends/prices', { params })
  return data as { date: string; price_usd_per_kg: number; crop_name: string }[]
}


