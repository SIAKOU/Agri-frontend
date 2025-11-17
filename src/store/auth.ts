import { create } from 'zustand'

export type UserRole = 'admin' | 'analyst' | 'viewer'

export type AuthUser = {
  id: string
  email: string
  name: string
  role: UserRole
}

type AuthState = {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  login: (payload: { user: AuthUser; token: string }) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: ({ user, token }) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user, token, isAuthenticated: true })
  },
  logout: () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    set({ user: null, token: null, isAuthenticated: false })
  },
}))

export function bootstrapAuthFromStorage() {
  const token = localStorage.getItem('auth_token')
  const userRaw = localStorage.getItem('auth_user')
  if (token && userRaw) {
    try {
      const user = JSON.parse(userRaw) as AuthUser
      useAuthStore.getState().login({ user, token })
    } catch {/* ignore */}
  }
}


