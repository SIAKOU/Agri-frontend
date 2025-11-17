import { useState, useEffect } from 'react'
import { useWebSocket } from '@/hooks/useWebSocket'
import { useAuthStore } from '@/store/auth'

export default function WebSocketTestPage() {
  const { user } = useAuthStore()
  const socketRef = useWebSocket(['test'])
  const [connectionStatus, setConnectionStatus] = useState('disconnected')
  const [messages, setMessages] = useState<string[]>([])

  useEffect(() => {
    const socket = socketRef.current
    if (!socket) return

    const handleOpen = () => {
      setConnectionStatus('connected')
      setMessages(prev => [...prev, 'WebSocket connected'])
    }

    const handleClose = () => {
      setConnectionStatus('disconnected')
      setMessages(prev => [...prev, 'WebSocket disconnected'])
    }

    const handleError = (error: Event) => {
      setConnectionStatus('error')
      setMessages(prev => [...prev, `WebSocket error: ${JSON.stringify(error)}`])
    }

    const handleMessage = (event: MessageEvent) => {
      setMessages(prev => [...prev, `Message received: ${event.data}`])
    }

    socket.addEventListener('open', handleOpen)
    socket.addEventListener('close', handleClose)
    socket.addEventListener('error', handleError)
    socket.addEventListener('message', handleMessage)

    return () => {
      socket.removeEventListener('open', handleOpen)
      socket.removeEventListener('close', handleClose)
      socket.removeEventListener('error', handleError)
      socket.removeEventListener('message', handleMessage)
    }
  }, [socketRef.current])

  const sendMessage = () => {
    const socket = socketRef.current
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'ping'
      }))
      setMessages(prev => [...prev, 'Ping sent'])
    } else {
      setMessages(prev => [...prev, 'Cannot send message - WebSocket not open'])
    }
  }

  const subscribeToTopics = () => {
    const socket = socketRef.current
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'subscribe',
        topics: ['test', 'alerts']
      }))
      setMessages(prev => [...prev, 'Subscribed to topics'])
    } else {
      setMessages(prev => [...prev, 'Cannot subscribe - WebSocket not open'])
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">WebSocket Test</h1>
      
      <div className="mb-4 p-4 bg-gray-100 rounded">
        <p className="font-semibold">User ID: {user?.id || 'Not logged in'}</p>
        <p className="font-semibold">Connection Status: 
          <span className={`ml-2 px-2 py-1 rounded ${
            connectionStatus === 'connected' ? 'bg-green-200 text-green-800' :
            connectionStatus === 'disconnected' ? 'bg-red-200 text-red-800' :
            'bg-yellow-200 text-yellow-800'
          }`}>
            {connectionStatus}
          </span>
        </p>
      </div>

      <div className="mb-4 space-x-2">
        <button 
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Send Ping
        </button>
        <button 
          onClick={subscribeToTopics}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Subscribe to Topics
        </button>
      </div>

      <div className="border rounded p-4">
        <h2 className="text-xl font-semibold mb-2">Messages</h2>
        <div className="h-64 overflow-y-auto bg-white p-2 border rounded">
          {messages.map((msg, index) => (
            <div key={index} className="mb-1 p-2 bg-gray-50 border-b">
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}