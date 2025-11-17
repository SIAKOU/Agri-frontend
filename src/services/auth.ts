import { api } from '@/services/api'
import { useAuthStore } from '@/store/auth'
import type { AuthUser } from '@/store/auth'

type LoginPayload = { username: string; password: string; remember_me?: boolean }
type LoginResponse = {
  user: AuthUser
  access_token: string
  refresh_token: string
  expires_in: number
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    username: payload.username,
    password: payload.password,
    remember_me: Boolean(payload.remember_me),
  })
  useAuthStore.getState().login({ user: data.user, token: data.access_token })
  return data
}

export async function logout() {
  try {
    await api.post('/auth/logout')
  } finally {
    useAuthStore.getState().logout()
  }
}

export async function fetchMe() {
  const { data } = await api.get<AuthUser>('/auth/me')
  return data
}

export async function refreshTokens() {
  const { data } = await api.post<{ access_token: string; refresh_token: string; expires_in: number }>(
    '/auth/refresh'
  )
  const current = useAuthStore.getState()
  if (current.user) current.login({ user: current.user, token: data.access_token })
  return data
}


