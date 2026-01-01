import axios from 'axios'
import type { AxiosError, AxiosInstance } from 'axios'
import { useAuthStore } from '@/store/auth'
import { refreshTokens } from '@/services/auth'

export type ApiClientOptions = {
  baseURL?: string
  getToken?: () => string | null
}

export function createApiClient(options: ApiClientOptions = {}): AxiosInstance {
  const instance = axios.create({
    baseURL: options.baseURL ?? import.meta.env.VITE_API_BASE_URL ?? '/api',
    timeout: 20000,
  })

  instance.interceptors.request.use((config) => {
    const token = options.getToken?.() ?? useAuthStore.getState().token
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const original = error.config as (typeof error)['config'] & { _retry?: number }
      // Token expiré → tenter un refresh une seule fois
      if (error.response?.status === 401 && !original?._retry) {
        try {
          if (original) original._retry = 1
          await refreshTokens()
          return instance(original!)
        } catch {
          useAuthStore.getState().logout()
        }
      }
      // Retry réseau basique pour erreurs temporaires
      const shouldRetry = !error.response && (!original?._retry || original._retry < 2)
      if (shouldRetry && original) {
        original._retry = (original._retry ?? 0) + 1
        await new Promise(r => setTimeout(r, 300 * (original._retry || 1)))
        return instance(original)
      }
      return Promise.reject(error)
    }
  )

  return instance
}

export const api = createApiClient()


