import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/Modal'
import { Loader } from '@/components/ui/Loader'
import { api } from '@/services/api'
import {
  Activity,
  Server,
  Database,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Eye,
  Cpu,
  HardDrive,
  Zap,
  Users,
  FileText,
} from 'lucide-react'

interface SystemMetrics {
  cpu_usage: number
  memory_usage: number
  disk_usage: number
  network_io: {
    bytes_sent: number
    bytes_received: number
  }
  active_users: number
  database_connections: number
  response_time: number
  uptime: number
  requests_per_second: number
  error_rate: number
  cache_hit_rate: number
  file_storage_used: number
  file_storage_total: number
}

interface ServiceStatus {
  id: string
  name: string
  status: 'healthy' | 'warning' | 'critical'
  last_check: string
  response_time: number
  description: string
  url?: string
  version?: string
  last_deploy?: string
}

interface Alert {
  id: string
  type: 'info' | 'warning' | 'error'
  title: string
  message: string
  timestamp: string
  resolved: boolean
  service_id?: string
  severity: 'low' | 'medium' | 'high' | 'critical'
}

interface PerformanceHistory {
  timestamp: string
  cpu: number
  memory: number
  disk: number
  network_in: number
  network_out: number
}

export default function SystemMonitoringPage() {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null)
  const [services, setServices] = useState<ServiceStatus[]>([])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [performanceHistory, setPerformanceHistory] = useState<PerformanceHistory[]>([])
  const [loading, setLoading] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [showServiceModal, setShowServiceModal] = useState(false)
  const [showAlertsModal, setShowAlertsModal] = useState(false)
  const [selectedService, setSelectedService] = useState<ServiceStatus | null>(null)
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '7d'>('24h')

  useEffect(() => {
    loadSystemData()
    
    let interval: any
    if (autoRefresh) {
      interval = setInterval(() => {
        loadSystemData()
      }, 30 * 1000)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRefresh])

  const loadSystemData = async () => {
    setLoading(true)
    try {
      const [metricsRes, servicesRes, alertsRes] = await Promise.all([
        api.get('/system/metrics'),
        api.get('/system/services'),
        api.get('/system/alerts')
      ])
      
      setMetrics(metricsRes.data)
      setServices(servicesRes.data || [])
      // Fix: Ensure alerts is always an array
      setAlerts(Array.isArray(alertsRes.data) ? alertsRes.data : [])
      
      // Load performance history
      loadPerformanceHistory()
    } catch (error) {
      console.error('Error loading system data:', error)
      
      // Mock data
      setMetrics({
        cpu_usage: 35.2,
        memory_usage: 68.5,
        disk_usage: 42.1,
        network_io: {
          bytes_sent: 1250000000,
          bytes_received: 2340000000
        },
        active_users: 127,
        database_connections: 45,
        response_time: 89,
        uptime: 2592000, // 30 days in seconds
        requests_per_second: 42.5,
        error_rate: 0.2,
        cache_hit_rate: 87.3,
        file_storage_used: 125000000000, // 125 GB
        file_storage_total: 500000000000 // 500 GB
      })
      
      setServices([
        {
          id: '1',
          name: 'API Backend',
          status: 'healthy',
          last_check: new Date().toISOString(),
          response_time: 89,
          description: 'Service API principal',
          url: 'https://api.agri-intel.com/health',
          version: 'v2.4.1',
          last_deploy: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '2',
          name: 'Base de Données',
          status: 'healthy',
          last_check: new Date().toISOString(),
          response_time: 12,
          description: 'PostgreSQL Database',
          url: 'postgresql://localhost:5432',
          version: '14.5',
          last_deploy: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '3',
          name: 'Redis Cache',
          status: 'warning',
          last_check: new Date().toISOString(),
          response_time: 156,
          description: 'Système de cache Redis',
          url: 'redis://localhost:6379',
          version: '7.0.4',
          last_deploy: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '4',
          name: 'File Storage',
          status: 'healthy',
          last_check: new Date().toISOString(),
          response_time: 45,
          description: 'Stockage de fichiers S3',
          url: 's3://agri-intel-files',
          version: 'v1.2.0',
          last_deploy: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '5',
          name: 'ML Pipeline',
          status: 'critical',
          last_check: new Date().toISOString(),
          response_time: 0,
          description: 'Pipeline de machine learning',
          url: 'http://ml.agri-intel.com',
          version: 'v3.1.2',
          last_deploy: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ])
      
      // Ensure alerts is always an array
      setAlerts([
        {
          id: '1',
          type: 'warning',
          title: 'Utilisation mémoire élevée',
          message: 'L\'utilisation de la mémoire dépasse 65% depuis 10 minutes',
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          resolved: false,
          service_id: '2',
          severity: 'medium'
        },
        {
          id: '2',
          type: 'error',
          title: 'ML Pipeline indisponible',
          message: 'Le service de machine learning ne répond pas',
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          resolved: false,
          service_id: '5',
          severity: 'critical'
        },
        {
          id: '3',
          type: 'info',
          title: 'Redémarrage planifié',
          message: 'Maintenance programmée pour demain à 2h00',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          resolved: false,
          severity: 'low'
        },
        {
          id: '4',
          type: 'warning',
          title: 'Taux d\'erreurs élevé',
          message: 'Le taux d\'erreurs a dépassé 1% dans les dernières 5 minutes',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          resolved: true,
          service_id: '1',
          severity: 'high'
        }
      ])
      
      // Mock performance history
      const mockHistory: PerformanceHistory[] = []
      const now = Date.now()
      for (let i = 23; i >= 0; i--) {
        const timestamp = new Date(now - i * 60 * 60 * 1000).toISOString()
        mockHistory.push({
          timestamp,
          cpu: 20 + Math.random() * 50,
          memory: 50 + Math.random() * 30,
          disk: 30 + Math.random() * 40,
          network_in: 1000000 + Math.random() * 5000000,
          network_out: 500000 + Math.random() * 3000000
        })
      }
      setPerformanceHistory(mockHistory)
    } finally {
      setLoading(false)
    }
  }

  const loadPerformanceHistory = async () => {
    try {
      const response = await api.get(`/system/performance-history?range=${timeRange}`)
      setPerformanceHistory(response.data || [])
    } catch (error) {
      console.error('Error loading performance history:', error)
      // Mock data already set in loadSystemData
    }
  }

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    
    return `${days}j ${hours}h ${minutes}m`
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-700 bg-green-100'
      case 'warning':
        return 'text-yellow-700 bg-yellow-100'
      case 'critical':
        return 'text-red-700 bg-red-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <CheckCircle className="w-5 h-5 text-blue-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'text-blue-700 bg-blue-100'
      case 'medium':
        return 'text-yellow-700 bg-yellow-100'
      case 'high':
        return 'text-orange-700 bg-orange-100'
      case 'critical':
        return 'text-red-700 bg-red-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  const resolveAlert = async (alertId: string) => {
    try {
      await api.patch(`/system/alerts/${alertId}/resolve`)
      setAlerts(alerts.map(alert => 
        alert.id === alertId ? { ...alert, resolved: true } : alert
      ))
    } catch (error) {
      console.error('Error resolving alert:', error)
    }
  }

  const getMetricTrend = (value: number, threshold: number) => {
    if (value > threshold) {
      return <TrendingUp className="w-4 h-4 text-red-500" />
    }
    return <TrendingDown className="w-4 h-4 text-green-500" />
  }

  const getAlertsByStatus = () => {
    // Ensure alerts is always an array before filtering
    const alertsArray = Array.isArray(alerts) ? alerts : []
    const unresolved = alertsArray.filter(alert => !alert.resolved)
    const critical = unresolved.filter(alert => alert.severity === 'critical')
    const warning = unresolved.filter(alert => alert.severity === 'high' || alert.severity === 'medium')
    const info = unresolved.filter(alert => alert.severity === 'low')
    
    return { critical, warning, info, total: unresolved.length }
  }

  const alertsByStatus = getAlertsByStatus()

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Monitoring Système</h1>
                <p className="text-gray-600 mt-1">
                  Surveillance en temps réel de l'état du système
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="secondary"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={autoRefresh ? "bg-green-100 text-green-700" : ""}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                  Auto-refresh {autoRefresh ? 'ON' : 'OFF'}
                </Button>
                <Button onClick={() => loadSystemData()}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualiser
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* System Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics && (
              <>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Cpu className="w-8 h-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">CPU</p>
                        <p className="text-2xl font-semibold text-gray-900">
                          {metrics.cpu_usage?.toFixed(1) ?? 'N/A'}%
                        </p>
                      </div>
                    </div>
                    {getMetricTrend(metrics.cpu_usage, 80)}
                  </div>
                  <div className="mt-4">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${metrics.cpu_usage > 80 ? 'bg-red-500' : 'bg-blue-500'}`}
                        style={{ width: `${metrics.cpu_usage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Server className="w-8 h-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Mémoire</p>
                        <p className="text-2xl font-semibold text-gray-900">
                          {metrics.memory_usage?.toFixed(1) ?? 'N/A'}%
                        </p>
                      </div>
                    </div>
                    {getMetricTrend(metrics.memory_usage, 70)}
                  </div>
                  <div className="mt-4">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${metrics.memory_usage > 70 ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${metrics.memory_usage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <HardDrive className="w-8 h-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Disque</p>
                        <p className="text-2xl font-semibold text-gray-900">
                          {metrics.disk_usage?.toFixed(1) ?? 'N/A'}%
                        </p>
                      </div>
                    </div>
                    {getMetricTrend(metrics.disk_usage, 85)}
                  </div>
                  <div className="mt-4">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${metrics.disk_usage > 85 ? 'bg-red-500' : 'bg-purple-500'}`}
                        style={{ width: `${metrics.disk_usage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center">
                    <Activity className="w-8 h-8 text-orange-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Utilisateurs</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {metrics.active_users}
                      </p>
                      <p className="text-xs text-gray-500">actifs</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Additional Metrics */}
          {metrics && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Database className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Connexions DB</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {metrics.database_connections}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Clock className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Temps de réponse</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {metrics.response_time}ms
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Server className="w-8 h-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Uptime</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatUptime(metrics.uptime)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Zap className="w-8 h-8 text-yellow-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Requêtes/s</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {metrics.requests_per_second?.toFixed(1) ?? 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Historique des performances</h2>
                <div className="flex space-x-2">
                  <Button 
                    variant="secondary" 
                    onClick={() => {
                      setTimeRange('1h')
                      loadPerformanceHistory()
                    }}
                    className={timeRange === '1h' ? 'bg-blue-100 text-blue-700' : ''}
                  >
                    1h
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => {
                      setTimeRange('24h')
                      loadPerformanceHistory()
                    }}
                    className={timeRange === '24h' ? 'bg-blue-100 text-blue-700' : ''}
                  >
                    24h
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => {
                      setTimeRange('7d')
                      loadPerformanceHistory()
                    }}
                    className={timeRange === '7d' ? 'bg-blue-100 text-blue-700' : ''}
                  >
                    7j
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-end justify-between space-x-2">
                  {Array.isArray(performanceHistory) && performanceHistory.length > 0 ? performanceHistory.map((point, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div className="w-full flex flex-col items-center space-y-1">
                        <div className="w-full bg-blue-200 rounded-t" style={{ 
                          height: `${Math.max(point.cpu / 100 * 150, 5)}px` 
                        }}>
                          <div className="w-full bg-blue-500 rounded-t" style={{
                            height: `${Math.max(point.cpu / 100 * 150, 5)}px`
                          }} />
                        </div>
                        <div className="w-full bg-green-200 rounded-t" style={{ 
                          height: `${Math.max(point.memory / 100 * 150, 5)}px` 
                        }}>
                          <div className="w-full bg-green-500 rounded-t" style={{
                            height: `${Math.max(point.memory / 100 * 150, 5)}px`
                          }} />
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mt-2">
                        {new Date(point.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  )) : (
                    <div className="flex justify-center items-center h-full w-full text-gray-500">
                      Aucune donnée d'historique de performance disponible.
                    </div>
                  )}
                </div>
                <div className="flex justify-center space-x-4 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                    <span className="text-xs">CPU</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                    <span className="text-xs">Mémoire</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-medium text-gray-900">Stockage des fichiers</h2>
              </div>
              <div className="p-6">
                {metrics && (
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Utilisation</span>
                      <span className="text-sm text-gray-500">
                        {formatBytes(metrics.file_storage_used)} / {formatBytes(metrics.file_storage_total)}
                      </span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-4">
                      <div 
                        className="bg-purple-500 h-4 rounded-full"
                        style={{ 
                          width: `${(metrics.file_storage_used / metrics.file_storage_total) * 100}%` 
                        }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="flex items-center">
                          <FileText className="w-5 h-5 text-blue-600 mr-2" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">Fichiers</p>
                            <p className="text-lg font-semibold">1,248</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-green-50 p-3 rounded">
                        <div className="flex items-center">
                          <Users className="w-5 h-5 text-green-600 mr-2" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">Utilisateurs</p>
                            <p className="text-lg font-semibold">89</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Services Status */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-medium text-gray-900">État des Services</h2>
              </div>
              <div className="p-6">
                {loading ? (
                  <div className="flex justify-center py-8">
                    <Loader />
                  </div>
                ) : (
                  (() => { // IIFE for conditional rendering logic
                    if (!Array.isArray(services) || services.length === 0) {
                      return (
                        <div className="text-center py-8 text-gray-500">
                          Aucun service trouvé.
                        </div>
                      );
                    }
                    return (
                      <div className="space-y-4">
                        {services.map((service) => (
                          <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center">
                              {getStatusIcon(service.status)}
                              <div className="ml-3">
                                <h3 className="font-medium text-gray-900">{service.name}</h3>
                                <p className="text-sm text-gray-500">{service.description}</p>
                                <p className="text-xs text-gray-400">v{service.version} • {service.url}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="text-right">
                                <span className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(service.status)}`}>
                                  {service.status}
                                </span>
                                <p className="text-xs text-gray-500 mt-1">
                                  {service.response_time}ms
                                </p>
                              </div>
                              <Button
                                variant="secondary"
                                className="text-sm px-3 py-1"
                                onClick={() => {
                                  setSelectedService(service)
                                  setShowServiceModal(true)
                                }}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()
                )}
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Alertes Récentes</h2>
                <Button 
                  variant="secondary" 
                  onClick={() => setShowAlertsModal(true)}
                >
                  Voir tout
                </Button>
              </div>
              <div className="p-6">
                {alerts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    Aucune alerte récente
                  </div>
                ) : (
                  <div className="space-y-4">
                    {alerts.filter(alert => !alert.resolved).slice(0, 5).map((alert) => (
                      <div key={alert.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-medium text-gray-900">{alert.title}</h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(alert.severity)}`}>
                              {alert.severity}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(alert.timestamp).toLocaleString('fr-FR')}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          className="text-sm px-3 py-1"
                          onClick={() => resolveAlert(alert.id)}
                        >
                          Résoudre
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Service Detail Modal */}
        {selectedService && (
          <Modal
            open={showServiceModal}
            onClose={() => setShowServiceModal(false)}
            title={`Détails - ${selectedService.name}`}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                {getStatusIcon(selectedService.status)}
                <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(selectedService.status)}`}>
                  {selectedService.status}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <p className="text-sm text-gray-900">{selectedService.description}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">URL</label>
                  <p className="text-sm text-gray-900 font-mono">{selectedService.url}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Version</label>
                    <p className="text-sm text-gray-900">{selectedService.version}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Dernier déploiement</label>
                    <p className="text-sm text-gray-900">
                      {selectedService.last_deploy ? new Date(selectedService.last_deploy).toLocaleDateString('fr-FR') : 'N/A'}
                    </p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Temps de réponse</label>
                  <p className="text-sm text-gray-900">{selectedService.response_time}ms</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Dernière vérification</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedService.last_check).toLocaleString('fr-FR')}
                  </p>
                </div>
              </div>
              
              <div className="flex justify-end pt-4">
                <Button onClick={() => setShowServiceModal(false)}>
                  Fermer
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* All Alerts Modal */}
        <Modal
          open={showAlertsModal}
          onClose={() => setShowAlertsModal(false)}
          title="Toutes les alertes"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-red-50 p-3 rounded text-center">
                <p className="text-2xl font-bold text-red-700">{alertsByStatus.critical.length}</p>
                <p className="text-sm text-red-600">Critiques</p>
              </div>
              <div className="bg-orange-50 p-3 rounded text-center">
                <p className="text-2xl font-bold text-orange-700">{alertsByStatus.warning.length}</p>
                <p className="text-sm text-orange-600">Avertissements</p>
              </div>
              <div className="bg-blue-50 p-3 rounded text-center">
                <p className="text-2xl font-bold text-blue-700">{alertsByStatus.info.length}</p>
                <p className="text-sm text-blue-600">Infos</p>
              </div>
              <div className="bg-gray-50 p-3 rounded text-center">
                <p className="text-2xl font-bold text-gray-700">{alertsByStatus.total}</p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Aucune alerte
                </div>
              ) : (
                <div className="space-y-3">
                  {[...alerts]
                    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                    .map((alert) => (
                      <div 
                        key={alert.id} 
                        className={`flex items-start space-x-3 p-4 border rounded-lg ${
                          alert.resolved ? 'bg-gray-50' : ''
                        }`}
                      >
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h4 className={`font-medium ${alert.resolved ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                              {alert.title}
                            </h4>
                            <div className="flex space-x-2">
                              <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(alert.severity)}`}>
                                {alert.severity}
                              </span>
                              {alert.resolved && (
                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                  Résolue
                                </span>
                              )}
                            </div>
                          </div>
                          <p className={`text-sm ${alert.resolved ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                            {alert.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(alert.timestamp).toLocaleString('fr-FR')}
                          </p>
                          {alert.service_id && (
                            <p className="text-xs text-gray-400 mt-1">
                              Service: {services.find(s => s.id === alert.service_id)?.name}
                            </p>
                          )}
                        </div>
                        {!alert.resolved && (
                          <Button
                            variant="outline"
                            className="text-sm px-3 py-1"
                            onClick={() => resolveAlert(alert.id)}
                          >
                            Résoudre
                          </Button>
                        )}
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
            
            <div className="flex justify-end pt-4">
              <Button variant="secondary" onClick={() => setShowAlertsModal(false)}>
                Fermer
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}