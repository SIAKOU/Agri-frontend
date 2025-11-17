import { useEffect, useRef } from 'react'
import { useAuthStore } from '../store/auth'

export function useWebSocket(topics: string[] = []) {
  const user = useAuthStore(s => s.user)
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    // Clear any existing connection
    if (wsRef.current) {
      try {
        wsRef.current.close()
      } catch (error) {
        console.error('Error closing existing WebSocket:', error)
      }
    }

    // Only connect if we have a valid user
    if (!user?.id) {
      console.warn('No valid user ID, skipping WebSocket connection')
      return
    }
    
    // Validate user ID format
    if (user.id === 'demo-user-123') {
      console.warn('Demo user detected, WebSocket connection may fail')
      // For demo purposes, we might want to skip connection or use a mock
      return
    }
    
    // Add a small delay to ensure the server is ready
    const connectTimeout = setTimeout(() => {
      try {
        // Use VITE_WEBSOCKET_URL if available, otherwise construct from location
        const wsBaseUrl = import.meta.env.VITE_WEBSOCKET_URL || 
                         (location.origin.replace(/^http/, 'ws').replace(':5173', ':8000'))
        const wsUrl = `${wsBaseUrl}/ws/${user.id}`
        console.log('Attempting WebSocket connection to:', wsUrl)
        const ws = new WebSocket(wsUrl)
        wsRef.current = ws

        ws.addEventListener('open', () => {
          console.log('WebSocket connected successfully')
          if (topics.length) ws.send(JSON.stringify({ type: 'subscribe', topics }))
        })

        // Add error handling
        ws.addEventListener('error', (error) => {
          console.error('WebSocket connection error:', error)
        })
        
        // Add close handling
        ws.addEventListener('close', (event) => {
          console.log('WebSocket closed:', event.code, event.reason)
        })
      } catch (error) {
        console.error('Error creating WebSocket connection:', error)
      }
    }, 100)

    return () => {
      clearTimeout(connectTimeout)
      if (wsRef.current) {
        try { 
          wsRef.current.close() 
        } catch (error) {
          console.error('Error closing WebSocket:', error)
        }
        wsRef.current = null
      }
    }
  }, [user?.id, JSON.stringify(topics)]) // Add topics to dependency array

  return wsRef
}