import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/select'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/Table'
import { Loader } from '@/components/ui/Loader'
import { api } from '@/services/api'
import {
  Key as KeyIcon,
  Plus as PlusIcon,
  Trash2 as TrashIcon,
  Eye as EyeIcon,
  EyeOff as EyeSlashIcon,
  Copy as DocumentDuplicateIcon,
  AlertTriangle as ExclamationTriangleIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  Cpu as CpuChipIcon,
  Shield as ShieldCheckIcon,
  List as ListIcon,
  Calendar as CalendarIcon
} from 'lucide-react'

interface APIKey {
  id: string
  name: string
  key: string
  is_active: boolean
  expires_at?: string
  created_at: string
  last_used_at?: string
  permissions: string[]
  usage_count: number
  rate_limit: number
}

interface APIKeyUsage {
  date: string
  requests: number
  errors: number
}

interface APIKeyLog {
  id: string
  api_key_id: string
  endpoint: string
  method: string
  status_code: number
  ip_address: string
  user_agent: string
  timestamp: string
  response_time_ms: number
}

export default function APIKeysPage() {
  const [apiKeys, setApiKeys] = useState<APIKey[]>([])
  const [usage, setUsage] = useState<APIKeyUsage[]>([])
  const [logs, setLogs] = useState<APIKeyLog[]>([])
  const [loading, setLoading] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showKeyModal, setShowKeyModal] = useState(false)
  const [showLogsModal, setShowLogsModal] = useState(false)
  const [selectedApiKey, setSelectedApiKey] = useState<APIKey | null>(null)
  const [newKey, setNewKey] = useState('')
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())
  const [logFilter, setLogFilter] = useState({
    endpoint: '',
    status: 'all',
    dateRange: '7d'
  })
  
  const [keyForm, setKeyForm] = useState({
    name: '',
    expires_days: 365,
    permissions: [] as string[],
    rate_limit: 1000
  })

  const availablePermissions = [
    { id: 'read:all', label: 'Lecture globale', description: 'Accès en lecture à toutes les données' },
    { id: 'write:all', label: 'Écriture globale', description: 'Accès en écriture à toutes les données' },
    { id: 'read:analytics', label: 'Lecture Analytics', description: 'Accès aux données d\'analyse' },
    { id: 'read:predictions', label: 'Lecture Prédictions', description: 'Accès aux prédictions ML' },
    { id: 'write:predictions', label: 'Écriture Prédictions', description: 'Création de prédictions' },
    { id: 'read:community', label: 'Lecture Communauté', description: 'Accès aux données communautaires' },
    { id: 'write:community', label: 'Écriture Communauté', description: 'Modification des données communautaires' },
    { id: 'admin', label: 'Administration', description: 'Accès administrateur complet' }
  ]

  useEffect(() => {
    loadAPIKeys()
    loadUsageStats()
  }, [])

  const loadAPIKeys = async () => {
    setLoading(true)
    try {
      const response = await api.get('/auth/api-keys')
      setApiKeys(response.data || [])
    } catch (error) {
      console.error('Error loading API keys:', error)
      // Mock data
      setApiKeys([
        {
          id: '1',
          name: 'Application Mobile',
          key: 'ak_1234567890abcdef1234567890abcdef',
          is_active: true,
          expires_at: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
          created_at: new Date().toISOString(),
          last_used_at: new Date().toISOString(),
          permissions: ['read:analytics', 'read:predictions'],
          usage_count: 1250,
          rate_limit: 1000
        },
        {
          id: '2',
          name: 'Script de Synchronisation',
          key: 'ak_abcdef1234567890abcdef1234567890',
          is_active: false,
          created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          permissions: ['read:all'],
          usage_count: 0,
          rate_limit: 500
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const loadUsageStats = async () => {
    try {
      const response = await api.get('/auth/api-keys/usage')
      setUsage(response.data || [])
    } catch (error) {
      console.error('Error loading usage stats:', error)
      // Mock data
      const mockUsage = []
      for (let i = 6; i >= 0; i--) {
        const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
        mockUsage.push({
          date: date.toISOString().split('T')[0],
          requests: Math.floor(Math.random() * 1000),
          errors: Math.floor(Math.random() * 10)
        })
      }
      setUsage(mockUsage)
    }
  }

  const loadApiKeyLogs = async (apiKeyId: string) => {
    try {
      setLoading(true)
      const response = await api.get(`/auth/api-keys/${apiKeyId}/logs`)
      setLogs(response.data || [])
    } catch (error) {
      console.error('Error loading API key logs:', error)
      // Mock data
      const mockLogs: APIKeyLog[] = []
      for (let i = 0; i < 20; i++) {
        const methods = ['GET', 'POST', 'PUT', 'DELETE']
        const endpoints = [
          '/api/v1/analytics/production',
          '/api/v1/predictions/weather',
          '/api/v1/data/farmers',
          '/api/v1/community/posts',
          '/api/v1/alerts'
        ]
        const statusCodes = [200, 201, 400, 401, 403, 404, 500]
        
        mockLogs.push({
          id: `log_${i}`,
          api_key_id: apiKeyId,
          endpoint: endpoints[Math.floor(Math.random() * endpoints.length)],
          method: methods[Math.floor(Math.random() * methods.length)],
          status_code: statusCodes[Math.floor(Math.random() * statusCodes.length)],
          ip_address: `192.168.1.${Math.floor(Math.random() * 255)}`,
          user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          response_time_ms: Math.floor(Math.random() * 500)
        })
      }
      setLogs(mockLogs)
    } finally {
      setLoading(false)
    }
  }

  const createAPIKey = async () => {
    try {
      setLoading(true)
      const response = await api.post('/auth/api-keys', keyForm)
      setNewKey(response.data.key)
      setShowCreateModal(false)
      setShowKeyModal(true)
      setKeyForm({
        name: '',
        expires_days: 365,
        permissions: [],
        rate_limit: 1000
      })
      loadAPIKeys()
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Erreur lors de la création de la clé API')
    } finally {
      setLoading(false)
    }
  }

  const revokeAPIKey = async (keyId: string) => {
    if (confirm('Révoquer cette clé API ? Cette action est irréversible.')) {
      try {
        await api.delete(`/auth/api-keys/${keyId}`)
        loadAPIKeys()
      } catch (error: any) {
        alert('Erreur lors de la révocation')
      }
    }
  }

  const toggleKeyStatus = async (keyId: string, currentStatus: boolean) => {
    try {
      await api.patch(`/auth/api-keys/${keyId}`, {
        is_active: !currentStatus
      })
      loadAPIKeys()
    } catch (error: any) {
      alert('Erreur lors du changement de statut')
    }
  }

  const toggleKeyVisibility = (keyId: string) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(keyId)) {
      newVisible.delete(keyId)
    } else {
      newVisible.add(keyId)
    }
    setVisibleKeys(newVisible)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Clé copiée dans le presse-papiers')
  }

  const maskKey = (key: string) => {
    if (key.length <= 8) return key
    return key.substring(0, 8) + '••••••••••••••••••••••••'
  }

  const getPermissionLabel = (permissionId: string) => {
    const permission = availablePermissions.find(p => p.id === permissionId)
    return permission?.label || permissionId
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR')
  }

  const isExpired = (expiresAt?: string) => {
    if (!expiresAt) return false
    return new Date(expiresAt) < new Date()
  }

  const getStatusColor = (statusCode: number) => {
    if (statusCode >= 200 && statusCode < 300) return 'text-green-600'
    if (statusCode >= 400 && statusCode < 500) return 'text-yellow-600'
    if (statusCode >= 500) return 'text-red-600'
    return 'text-gray-600'
    }

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-800'
      case 'POST': return 'bg-green-100 text-green-800'
      case 'PUT': return 'bg-yellow-100 text-yellow-800'
      case 'DELETE': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const viewLogs = (apiKey: APIKey) => {
    setSelectedApiKey(apiKey)
    loadApiKeyLogs(apiKey.id)
    setShowLogsModal(true)
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Gestion des Clés API</h1>
                <p className="text-gray-600 mt-1">
                  Créez et gérez vos clés API pour l\'accès programmatique
                </p>
              </div>
              <Button variant="default" onClick={() => setShowCreateModal(true)}>
                <PlusIcon className="w-5 h-5 mr-2" />
                Nouvelle Clé API
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <KeyIcon className="w-8 h-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Clés</p>
                  <p className="text-2xl font-semibold text-gray-900">{apiKeys.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <CheckCircleIcon className="w-8 h-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Clés Actives</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {Array.isArray(apiKeys) ? apiKeys.filter(k => k.is_active).length : 0}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <CpuChipIcon className="w-8 h-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Requêtes Totales</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {Array.isArray(apiKeys) ? apiKeys.reduce((sum, k) => sum + k.usage_count, 0).toLocaleString() : '0'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <ExclamationTriangleIcon className="w-8 h-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Clés Expirées</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {Array.isArray(apiKeys) ? apiKeys.filter(k => k.expires_at && isExpired(k.expires_at)).length : 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Chart */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">Utilisation des 7 derniers jours</h2>
              <div className="flex space-x-2">
                <Button variant="secondary" className="text-sm">
                  <CalendarIcon className="w-4 h-4 mr-1" />
                  7 jours
                </Button>
                <Button variant="secondary" className="text-sm">
                  <CalendarIcon className="w-4 h-4 mr-1" />
                  30 jours
                </Button>
              </div>
            </div>
            <div className="h-64 flex items-end justify-between space-x-2">
              {Array.isArray(usage) && usage.length > 0 ? usage.map((day, index) => {
                const maxRequests = Math.max(...usage.map(u => u.requests));
                const height = maxRequests > 0 ? (day.requests / maxRequests) * 200 : 5; // Ensure minimum height even for 0 requests
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div className="w-full bg-blue-200 rounded-t relative" style={{ 
                      height: `${Math.max(height, 5)}px` // Ensure a minimum height of 5px
                    }}>
                      <div className="w-full bg-blue-500 rounded-t absolute bottom-0" style={{
                        height: `${Math.max(height, 5)}px`
                      }} />
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {new Date(day.date).toLocaleDateString('fr-FR', { weekday: 'short' })}
                    </div>
                    <div className="text-xs font-medium">{day.requests}</div>
                  </div>
                )
              }) : (
                <div className="flex justify-center items-center h-full w-full text-gray-500">
                  Aucune donnée d\'utilisation disponible.
                </div>
              )}
            </div>
          </div>

          {/* API Keys Table */}
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-medium text-gray-900">Mes Clés API</h2>
              </div>
              <Table>
                <THead>
                  <TR>
                    <TH>Nom</TH>
                    <TH>Clé API</TH>
                    <TH>Statut</TH>
                    <TH>Permissions</TH>
                    <TH>Utilisation</TH>
                    <TH>Actions</TH>
                  </TR>
                </THead><TBody>
                                  {(() => {
                                    if (!Array.isArray(apiKeys)) {
                                      return (
                                        <TR>
                                          <TD colSpan={6}>
                                            <div className="text-center py-8 text-gray-500">
                                              Erreur de chargement des clés API.
                                            </div>
                                          </TD>
                                        </TR>
                                      );
                                    }
                                    if (apiKeys.length === 0) {
                                      return (
                                        <TR>
                                          <TD colSpan={6}>
                                            <div className="text-center py-8 text-gray-500">
                                              Aucune clé API trouvée
                                            </div>
                                          </TD>
                                        </TR>
                                      );
                                    }
                                    return apiKeys.map((apiKey) => (
                                      <TR key={apiKey.id}>
                                        <TD>
                                          <div>
                                            <div className="font-medium text-gray-900">{apiKey.name}</div>
                                            <div className="text-sm text-gray-500">ID: {apiKey.id}</div>
                                          </div>
                                        </TD>
                                        <TD>
                                          <div className="flex items-center space-x-2">
                                            <code className="text-sm bg-gray-100 px-2 py-1 rounded font-mono">
                                              {visibleKeys.has(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                                            </code>
                                            <Button
                                              className="text-sm px-2 py-1"
                                              variant="secondary"
                                              onClick={() => toggleKeyVisibility(apiKey.id)}
                                            >
                                              {visibleKeys.has(apiKey.id) ? (
                                                <EyeSlashIcon className="w-4 h-4" />
                                              ) : (
                                                <EyeIcon className="w-4 h-4" />
                                              )}
                                            </Button>
                                            <Button
                                              className="text-sm px-2 py-1"
                                              variant="secondary"
                                              onClick={() => copyToClipboard(apiKey.key)}
                                            >
                                              <DocumentDuplicateIcon className="w-4 h-4" />
                                            </Button>
                                          </div>
                                        </TD>
                                        <TD>
                                          <div className="space-y-1">
                                            <div className="flex items-center">
                                              {apiKey.is_active ? (
                                                <>
                                                  <CheckCircleIcon className="w-4 h-4 text-green-500 mr-1" />
                                                  <span className="text-green-700 text-sm">Active</span>
                                                </>
                                              ) : (
                                                <>
                                                  <ExclamationTriangleIcon className="w-4 h-4 text-red-500 mr-1" />
                                                  <span className="text-red-700 text-sm">Inactive</span>
                                                </>
                                              )}
                                            </div>
                                            {apiKey.expires_at && (
                                              <div className="flex items-center">
                                                <ClockIcon className="w-4 h-4 text-gray-400 mr-1" />
                                                <span className={`text-sm ${
                                                  isExpired(apiKey.expires_at) ? 'text-red-600' : 'text-gray-600'
                                                }`}>
                                                  {isExpired(apiKey.expires_at) ? 'Expirée' : `Expire le ${formatDate(apiKey.expires_at)}`}
                                                </span>
                                              </div>
                                            )}
                                          </div>
                                        </TD>
                                        <TD>
                                          <div className="space-y-1">
                                            {apiKey.permissions.slice(0, 2).map(permission => (
                                              <span
                                                key={permission}
                                                className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mr-1"
                                              >
                                                {getPermissionLabel(permission)}
                                              </span>
                                            ))}
                                            {apiKey.permissions.length > 2 && (
                                              <span className="text-xs text-gray-500">
                                                +{apiKey.permissions.length - 2} autres
                                              </span>
                                            )}
                                          </div>
                                        </TD>
                                        <TD>
                                          <div className="text-sm">
                                            <div>{apiKey.usage_count.toLocaleString()} requêtes</div>
                                            <div className="text-gray-500">Limite: {apiKey.rate_limit}/min</div>
                                            {apiKey.last_used_at && (
                                              <div className="text-gray-500">
                                                Dernière utilisation: {formatDate(apiKey.last_used_at)}
                                              </div>
                                            )}
                                          </div>
                                        </TD>
                                        <TD>
                                          <div className="flex space-x-2">
                                            <Button
                                              className="text-sm px-2 py-1"
                                              variant="secondary"
                                              onClick={() => viewLogs(apiKey)}
                                            >
                                              <ListIcon className="w-4 h-4" />
                                            </Button>
                                            <Button
                                              className={`text-sm px-2 py-1 ${apiKey.is_active ? "text-red-600 border-red-600 hover:bg-red-50" : ""}`}
                                              variant={apiKey.is_active ? "secondary" : "default"}
                                              onClick={() => toggleKeyStatus(apiKey.id, apiKey.is_active)}
                                            >
                                              {apiKey.is_active ? 'Désactiver' : 'Activer'}
                                            </Button>
                                            <Button
                                              className="text-sm px-2 py-1 text-red-600 border-red-600 hover:bg-red-50"
                                              variant="secondary"
                                              onClick={() => revokeAPIKey(apiKey.id)}
                                            >
                                              <TrashIcon className="w-4 h-4" />
                                            </Button>
                                          </div>
                                        </TD>
                                      </TR>
                                    ));
                                  })()}
                                </TBody>              </Table>
            </div>
          )}
        </div>

        {/* Create API Key Modal */}
        <Modal
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Créer une nouvelle clé API"
        >
          <div className="space-y-6">
            <Input
              value={keyForm.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeyForm({ ...keyForm, name: e.target.value })}
              placeholder="Ex: Application Mobile, Script de Backup"
              required
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                value={keyForm.expires_days.toString()}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeyForm({ ...keyForm, expires_days: parseInt(e.target.value) })}
                min="1"
                max="3650"
              />
              
              <Input
                type="number"
                value={keyForm.rate_limit.toString()}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeyForm({ ...keyForm, rate_limit: parseInt(e.target.value) })}
                min="1"
                max="10000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Permissions
              </label>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {availablePermissions.map(permission => (
                  <label key={permission.id} className="flex items-start">
                    <input
                      type="checkbox"
                      checked={keyForm.permissions.includes(permission.id)}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        if (e.target.checked) {
                          setKeyForm({
                            ...keyForm,
                            permissions: [...keyForm.permissions, permission.id]
                          })
                        } else {
                          setKeyForm({
                            ...keyForm,
                            permissions: keyForm.permissions.filter(p => p !== permission.id)
                          })
                        }
                      }}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{permission.label}</div>
                      <div className="text-sm text-gray-500">{permission.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex">
                <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400 mr-2" />
                <div className="text-sm text-yellow-700">
                  <strong>Important:</strong> La clé API ne sera affichée qu\'une seule fois après création.
                  Assurez-vous de la copier et de la stocker en sécurité.
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                Annuler
              </Button>
              <Button 
                onClick={createAPIKey}
                disabled={!keyForm.name || keyForm.permissions.length === 0}
              >
                Créer la clé API
              </Button>
            </div>
          </div>
        </Modal>

        {/* Show New Key Modal */}
        <Modal
          open={showKeyModal}
          onClose={() => setShowKeyModal(false)}
          title="Votre nouvelle clé API"
        >
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
                <span className="font-medium text-green-900">Clé API créée avec succès!</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Votre clé API (copiez-la maintenant)
              </label>
              <div className="flex space-x-2">
                <code className="flex-1 text-sm bg-gray-100 px-3 py-2 rounded border font-mono">
                  {newKey}
                </code>
                <Button onClick={() => copyToClipboard(newKey)}>
                  <DocumentDuplicateIcon className="w-4 h-4 mr-1" />
                  Copier
                </Button>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <ShieldCheckIcon className="w-5 h-5 text-red-400 mr-2" />
                <div className="text-sm text-red-700">
                  <strong>Sécurité:</strong> Cette clé ne sera plus jamais affichée. 
                  Stockez-la dans un endroit sûr et ne la partagez jamais.
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={() => setShowKeyModal(false)}>
                J\'ai copié ma clé
              </Button>
            </div>
          </div>
        </Modal>

        {/* API Key Logs Modal */}
        <Modal
          open={showLogsModal}
          onClose={() => setShowLogsModal(false)}
          title={`Journal d\'utilisation - ${selectedApiKey?.name || 'Clé API'}`}
        >
          <div className="space-y-4">
            {selectedApiKey && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900">{selectedApiKey.name}</h3>
                    <p className="text-sm text-gray-500">ID: {selectedApiKey.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Requêtes totales</p>
                    <p className="text-xl font-semibold">{selectedApiKey.usage_count}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                value={logFilter.endpoint}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLogFilter({...logFilter, endpoint: e.target.value})}
                placeholder="/api/v1/..."
              />
              
              <Select
                value={logFilter.status}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setLogFilter({...logFilter, status: e.target.value})}
                options={[
                  { value: 'all', label: 'Tous les statuts' },
                  { value: '2xx', label: 'Succès (2xx) '},
                  { value: '4xx', label: 'Erreur client (4xx)' },
                  { value: '5xx', label: 'Erreur serveur (5xx)' }
                ]}
              />
              
              <Select
                value={logFilter.dateRange}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setLogFilter({...logFilter, dateRange: e.target.value})}
                options={[
                  { value: '1d', label: 'Dernières 24h' },
                  { value: '7d', label: '7 derniers jours' },
                  { value: '30d', label: '30 derniers jours' }
                ]}
              />
            </div>

            {/* Logs Table */}
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader />
              </div>
            ) : (
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <THead>
                    <TR>
                      <TH>Date & Heure</TH>
                      <TH>Endpoint</TH>
                      <TH>Méthode</TH>
                      <TH>Statut</TH>
                      <TH>Temps (ms)</TH>
                      <TH>IP</TH>
                    </TR>
                  </THead>
                  <TBody>
                    {logs.length === 0 ? (
                      <TR>
                        <TD>
                          <div className="text-center py-8 text-gray-500">
                            Aucun journal d\'utilisation trouvé
                          </div>
                        </TD>
                      </TR>
                    ) : (
                      logs.map((log) => (
                        <TR key={log.id}>
                          <TD>
                            <div className="text-sm">
                              {formatDateTime(log.timestamp)}
                            </div>
                          </TD>
                          <TD>
                            <div className="text-sm font-mono text-gray-900">
                              {log.endpoint}
                            </div>
                          </TD>
                          <TD>
                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${getMethodColor(log.method)}`}>
                              {log.method}
                            </span>
                          </TD>
                          <TD>
                            <span className={`font-medium ${getStatusColor(log.status_code)}`}>
                              {log.status_code}
                            </span>
                          </TD>
                          <TD>
                            <div className="text-sm">
                              {log.response_time_ms}
                            </div>
                          </TD>
                          <TD>
                            <div className="text-sm text-gray-500">
                              {log.ip_address}
                            </div>
                          </TD>
                        </TR>
                      ))
                    )}
                  </TBody>
                </Table>
              </div>
            )}

            <div className="flex justify-end pt-4">
              <Button variant="secondary" onClick={() => setShowLogsModal(false)}>
                Fermer
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}
