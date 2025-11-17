import { api } from '@/services/api'
import type { User } from '@/types/user'

export async function listUsers(page = 1, perPage = 20) {
  const { data } = await api.get<{ users: User[]; total: number; page: number; per_page: number; pages: number }>(`/users`, { params: { page, per_page: perPage } })
  return data
}

export async function getUser(userId: string) {
  const { data } = await api.get<User>(`/users/${userId}`)
  return data
}


