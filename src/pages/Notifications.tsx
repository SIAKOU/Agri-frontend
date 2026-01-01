import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/select'
import { Loader } from '@/components/ui/Loader'
import { useWebSocket } from '@/hooks/useWebSocket'
import { useAuthStore } from '@/store/auth'
import { api } from '@/services/api'
import {
  Bell as BellIcon,
  AlertTriangle as ExclamationTriangleIcon,
  Info as InformationCircleIcon,
  CheckCircle as CheckCircleIcon,
  X as XMarkIcon,
  Settings as Cog6ToothIcon,
  Trash2 as TrashIcon,
  Eye as EyeIcon,
  Clock as ClockIcon,
  Mail as EnvelopeIcon,
  Smartphone as DevicePhoneMobileIcon,
  Monitor as ComputerDesktopIcon,
  Signal as SignalIcon,
  Wifi as WifiIcon,
  AlertCircle as ExclamationCircleIcon
} from 'lucide-react'

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'error' | 'success'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  is_read: boolean
  created_at: string
  expires_at?: string
  action_url?: string
  metadata?: Record<string, any>
}

interface NotificationSettings {
  email_notifications: boolean
  push_notifications: boolean
  sms_notifications: boolean
  in_app_notifications: boolean
  alert_threshold: string
  quiet_hours_start: string
  quiet_hours_end: string
  notification_types: string[]
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [realtimeNotifications, setRealtimeNotifications] = useState<Notification[]>([])
  const [settings, setSettings] = useState<NotificationSettings>({
    email_notifications: true,
    push_notifications: true,
    sms_notifications: false,
    in_app_notifications: true,
    alert_threshold: 'medium',
    quiet_hours_start: '22:00',
    quiet_hours_end: '07:00',
    notification_types: ['alerts', 'system', 'community']
  })
  const [loading, setLoading] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('disconnected')
  const [unreadCount, setUnreadCount] = useState(0)

  const { user } = useAuthStore()

  // WebSocket connection
  const socketRef = useWebSocket([`notifications:${user?.id}`])
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const socket = socketRef.current
    if (!socket) return

    const handleOpen = () => {
      setIsConnected(true)
      setConnectionStatus('connected')
    }

    const handleClose = () => {
      setIsConnected(false)
      setConnectionStatus('disconnected')
    }

    const handleError = (error: Event) => {
      console.error('WebSocket error:', error)
      setConnectionStatus('disconnected')
    }

    const handleMessage = (event: MessageEvent) => {
      handleWebSocketMessage(event.data)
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
  }, [socketRef.current, user?.id])

  useEffect(() => {
    loadNotifications()
    loadSettings()
  }, [])

  useEffect(() => {
    setConnectionStatus(isConnected ? 'connected' : 'disconnected')
  }, [isConnected])

  useEffect(() => {
    const unread = notifications.filter(n => !n.is_read).length
    setUnreadCount(unread)
  }, [notifications])

  function handleWebSocketMessage(data: any) {
    try {
      const message = typeof data === 'string' ? JSON.parse(data) : data
      
      switch (message.type) {
        case 'notification':
          const notification: Notification = {
            id: Date.now().toString(),
            title: message.data?.title || 'Notification',
            message: message.data?.message || 'Vous avez une nouvelle notification',
            type: message.data?.type || 'info',
            priority: message.data?.priority || 'medium',
            is_read: false,
            created_at: new Date().toISOString(),
            metadata: message.data?.metadata
          }
          setRealtimeNotifications(prev => [notification, ...prev])
          setNotifications(prev => [notification, ...prev])
          showNotificationToast(notification)
          break
          
        case 'alert':
          const alert: Notification = {
            id: Date.now().toString(),
            title: 'Alerte Système',
            message: message.data?.message || 'Nouvelle alerte système',
            type: 'warning',
            priority: 'high',
            is_read: false,
            created_at: new Date().toISOString(),
            metadata: message.data
          }
          setRealtimeNotifications(prev => [alert, ...prev])
          setNotifications(prev => [alert, ...prev])
          showNotificationToast(alert)
          break
          
        case 'system_message':
          const systemNotif: Notification = {
            id: Date.now().toString(),
            title: 'Message Système',
            message: message.message || 'Message système',
            type: 'info',
            priority: 'medium',
            is_read: false,
            created_at: new Date().toISOString()
          }
          setRealtimeNotifications(prev => [systemNotif, ...prev])
          setNotifications(prev => [systemNotif, ...prev])
          break
          
        case 'pong':
          // Handle ping/pong for connection health
          break
      }
    } catch (error) {
      console.error('Error parsing WebSocket message:', error)
    }
  }

  const showNotificationToast = (notification: Notification) => {
    // Create toast notification
    if (Notification.permission === 'granted' && settings.push_notifications) {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/logo.png',
        tag: notification.id
      })
    }
  }

  const loadNotifications = async () => {
    setLoading(true)
    try {
      const response = await api.get('/alerts', {
        params: { limit: 50 }
      })
      // Ensure we're setting an array
      const notificationsData = Array.isArray(response.data) ? response.data : []
      setNotifications(notificationsData)
    } catch (error) {
      console.error('Error loading notifications:', error)
      // Fallback to mock data
      setNotifications([
        {
          id: '1',
          title: 'Alerte Météo',
          message: 'Risque de sécheresse dans votre région',
          type: 'warning',
          priority: 'high',
          is_read: false,
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Nouvelle Prédiction',
          message: 'Rendement prévu en hausse de 15%',
          type: 'success',
          priority: 'medium',
          is_read: true,
          created_at: new Date(Date.now() - 3600000).toISOString()
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const loadSettings = async () => {
    try {
      const response = await api.get('/users/notification-settings')
      // Ensure notification_types is always an array
      const settingsData = {
        ...response.data,
        notification_types: Array.isArray(response.data?.notification_types) 
          ? response.data.notification_types 
          : ['alerts', 'system', 'community'] // Default values
      }
      setSettings(settingsData)
    } catch (error) {
      console.error('Error loading settings:', error)
    }
  }

  const saveSettings = async () => {
    try {
      await api.put('/users/notification-settings', settings)
      setShowSettingsModal(false)
      // Request browser permission for notifications
      if (settings.push_notifications && Notification.permission === 'default') {
        await Notification.requestPermission()
      }
    } catch (error: any) {
      alert('Erreur lors de la sauvegarde des paramètres')
    }
  }

  const markAsRead = async (notificationId: string) => {
    try {
      await api.patch(`/alerts/${notificationId}/read`)
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n)
      )
    } catch (error) {
      console.error('Error marking as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await api.post('/alerts/mark-all-read')
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
    } catch (error) {
      console.error('Error marking all as read:', error)
    }
  }

  const deleteNotification = async (notificationId: string) => {
    try {
      await api.delete(`/alerts/${notificationId}`)
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      setRealtimeNotifications(prev => prev.filter(n => n.id !== notificationId))
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  const clearAll = async () => {
    if (confirm('Supprimer toutes les notifications ?')) {
      try {
        await api.delete('/alerts/clear-all')
        setNotifications([])
        setRealtimeNotifications([])
      } catch (error) {
        console.error('Error clearing all:', error)
      }
    }
  }

  const testWebSocket = () => {
    const socket = socketRef.current
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'ping'
      }))
    } else {
      console.warn('WebSocket is not open. Current state:', socket?.readyState)
      // Optionally show a user-friendly message
      alert('La connexion WebSocket n\'est pas active. Veuillez réessayer plus tard.')
    }
  }

  const subscribeToTopics = () => {
    const socket = socketRef.current
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({
        type: 'subscribe',
        topics: ['alerts', 'system', 'weather', 'predictions']
      }))
      alert('Abonné aux topics avec succès')
    } else {
      console.warn('WebSocket is not open. Current state:', socket?.readyState)
      // Optionally show a user-friendly message
      alert('La connexion WebSocket n\'est pas active. Veuillez réessayer plus tard.')
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />
      case 'error': return <ExclamationCircleIcon className="w-5 h-5 text-red-500" />
      case 'success': return <CheckCircleIcon className="w-5 h-5 text-green-500" />
      default: return <InformationCircleIcon className="w-5 h-5 text-blue-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 border-red-500 text-red-800'
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-800'
      case 'medium': return 'bg-yellow-100 border-yellow-500 text-yellow-800'
      default: return 'bg-blue-100 border-blue-500 text-blue-800'
    }
  }

  const filteredNotifications = Array.isArray(notifications) ? notifications.filter(n => {
    if (filter === 'unread') return !n.is_read
    if (filter === 'read') return n.is_read
    if (filter === 'alerts') return n.type === 'warning' || n.type === 'error'
    return true
  }) : []

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                  <BellIcon className="w-8 h-8 mr-3" />
                  Notifications
                  {unreadCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-sm px-2 py-1 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </h1>
                <p className="text-gray-600 mt-1">
                  Restez informé des alertes et événements importants
                </p>
              </div>
              <div className="flex items-center space-x-4">
                {/* Connection Status */}
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${
                    connectionStatus === 'connected' ? 'bg-green-500' : 
                    connectionStatus === 'connecting' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <span className="text-sm text-gray-600">
                    {connectionStatus === 'connected' ? 'Connecté' : 
                     connectionStatus === 'connecting' ? 'Connexion...' : 'Déconnecté'}
                  </span>
                </div>
                
                <Button variant="secondary" onClick={testWebSocket} disabled={!isConnected}>
                  <SignalIcon className="w-5 h-5 mr-2" />
                  Test Connexion
                </Button>
                
                <Button onClick={() => setShowSettingsModal(true)}>
                  <Cog6ToothIcon className="w-5 h-5 mr-2" />
                  Paramètres
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Actions Bar */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex space-x-4">
              <Select value={filter} onValueChange={(value) => setFilter(value)}
                options={[
                  { value: 'all', label: 'Toutes' },
                  { value: 'unread', label: 'Non lues' },
                  { value: 'read', label: 'Lues' },
                  { value: 'alerts', label: 'Alertes' }
                ]}
              />
            </div>
            
            <div className="flex space-x-3">
              {unreadCount > 0 && (
                <Button variant="secondary" onClick={markAllAsRead}>
                  Marquer tout comme lu
                </Button>
              )}
              <Button variant="secondary" onClick={clearAll} className="text-red-600 border-red-600 hover:bg-red-50">
                <TrashIcon className="w-5 h-5 mr-2" />
                Tout supprimer
              </Button>
            </div>
          </div>

          {/* Real-time Notifications Banner */}
          {realtimeNotifications.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <WifiIcon className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-blue-800 font-medium">
                    {realtimeNotifications.length} nouvelle(s) notification(s) en temps réel
                  </span>
                </div>
                <Button 
                  className="text-sm px-3 py-1"
                  onClick={() => {
                    setRealtimeNotifications([])
                    loadNotifications()
                  }}
                >
                  Actualiser
                </Button>
              </div>
            </div>
          )}

          {/* Notifications List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : (
            <div className="space-y-4">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <BellIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune notification</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Vous êtes à jour avec toutes vos notifications.
                  </p>
                </div>
              ) : (
                filteredNotifications.map(notification => (
                  <div
                    key={notification.id}
                    className={`bg-white rounded-lg shadow border-l-4 p-6 ${
                      notification.is_read ? 'opacity-60' : ''
                    } ${getPriorityColor(notification.priority)}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-gray-900">
                              {notification.title}
                            </h3>
                            <div className="flex items-center text-sm text-gray-500">
                              <ClockIcon className="w-4 h-4 mr-1" />
                              {new Date(notification.created_at).toLocaleString()}
                            </div>
                          </div>
                          <p className="text-gray-700 mt-1">{notification.message}</p>
                          
                          {notification.metadata && (
                            <div className="mt-2 text-sm text-gray-600">
                              <details>
                                <summary className="cursor-pointer">Détails supplémentaires</summary>
                                <pre className="mt-2 p-2 bg-gray-100 rounded text-xs">
                                  {JSON.stringify(notification.metadata, null, 2)}
                                </pre>
                              </details>
                            </div>
                          )}

                          <div className="flex items-center space-x-4 mt-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              notification.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                              notification.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                              notification.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {notification.priority.toUpperCase()}
                            </span>
                            
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              notification.type === 'error' ? 'bg-red-100 text-red-800' :
                              notification.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                              notification.type === 'success' ? 'bg-green-100 text-green-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {notification.type.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        {!notification.is_read && (
                          <Button
                            className="text-sm px-2 py-1"
                            variant="secondary"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <EyeIcon className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          className="text-sm px-2 py-1 text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Settings Modal */}
        <Modal
          open={showSettingsModal}
          onClose={() => setShowSettingsModal(false)}
          title="Paramètres de notification"
        >
          <div className="space-y-6">
            {/* Notification Channels */}
            <div>
              <h3 className="text-lg font-medium mb-4">Canaux de notification</h3>
              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.in_app_notifications}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({ ...settings, in_app_notifications: e.target.checked })}
                    className="mr-3"
                  />
                  <ComputerDesktopIcon className="w-5 h-5 mr-2 text-gray-600" />
                  Notifications dans l'application
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.push_notifications}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({ ...settings, push_notifications: e.target.checked })}
                    className="mr-3"
                  />
                  <DevicePhoneMobileIcon className="w-5 h-5 mr-2 text-gray-600" />
                  Notifications push du navigateur
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.email_notifications}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({ ...settings, email_notifications: e.target.checked })}
                    className="mr-3"
                  />
                  <EnvelopeIcon className="w-5 h-5 mr-2 text-gray-600" />
                  Notifications par email
                </label>
              </div>
            </div>

            {/* Alert Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seuil d'alerte minimum
              </label>
              <Select
                value={settings.alert_threshold}
                onValueChange={(value) => setSettings({ ...settings, alert_threshold: value })}
              >
                {[
                  { value: 'low', label: 'Faible' },
                  { value: 'medium', label: 'Moyen' },
                  { value: 'high', label: 'Élevé' },
                  { value: 'urgent', label: 'Urgent uniquement' }
                ].map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </Select>
            </div>

            {/* Quiet Hours */}
            <div>
              <h3 className="text-lg font-medium mb-4">Heures de silence</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Début
                  </label>
                  <Input
                    type="time"
                    value={settings.quiet_hours_start}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({ ...settings, quiet_hours_start: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fin
                  </label>
                  <Input
                    type="time"
                    value={settings.quiet_hours_end}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSettings({ ...settings, quiet_hours_end: e.target.value })}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Aucune notification ne sera envoyée pendant ces heures
              </p>
            </div>

            {/* Notification Types */}
            <div>
              <h3 className="text-lg font-medium mb-4">Types de notification</h3>
              <div className="space-y-2">
                {[
                  { key: 'alerts', label: 'Alertes météo et agricoles' },
                  { key: 'system', label: 'Messages système' },
                  { key: 'community', label: 'Activité communautaire' },
                  { key: 'predictions', label: 'Nouvelles prédictions' },
                  { key: 'reports', label: 'Rapports et analyses' }
                ].map(type => (
                  <label key={type.key} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={(settings.notification_types || []).includes(type.key)}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        if (e.target.checked) {
                          setSettings({
                            ...settings,
                            notification_types: [...(settings.notification_types || []), type.key]
                          })
                        } else {
                          setSettings({
                            ...settings,
                            notification_types: (settings.notification_types || []).filter(t => t !== type.key)
                          })
                        }
                      }}
                      className="mr-3"
                    />
                    {type.label}
                  </label>
                ))}
              </div>
            </div>

            {/* WebSocket Test */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Test de connexion en temps réel</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${
                    connectionStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <span className="text-sm">
                    Statut: {connectionStatus === 'connected' ? 'Connecté' : 'Déconnecté'}
                  </span>
                </div>
                <div className="space-x-2">
                  <Button variant="secondary" onClick={subscribeToTopics} disabled={!isConnected}>
                    S'abonner aux topics
                  </Button>
                  <Button onClick={testWebSocket} disabled={!isConnected}>
                    Tester la connexion
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowSettingsModal(false)}>
                Annuler
              </Button>
              <Button onClick={saveSettings}>
                Sauvegarder
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}