import { api } from '@/services/api'

export async function askChatbot(message: string): Promise<{ reply: string }> {
  const { data } = await api.post('/chatbot/ask', { message })
  return data
}


