import { api } from '@/services/api'

export type YieldPredictionRequest = {
  country: string
  crop: string
  year: number
  temperature_avg: number
  precipitation_total: number
  gdp_per_capita: number
}

export async function predictYield(payload: YieldPredictionRequest) {
  const { data } = await api.post<{ predicted_yield_tonnes_per_ha: number }>(
    '/predictions/predict/yield',
    payload
  )
  return data
}


