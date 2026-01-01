import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Modal } from '@/components/ui/Modal'
import { Loader } from '@/components/ui/Loader'
import { api } from '@/services/api'
import {
  Settings,
  Save,
  RefreshCw,
  Shield,
  Database,
  Mail,
  Bell,
  HardDrive,
  AlertTriangle,
  Plug
} from 'lucide-react'

interface SystemConfig {
  general: {
    site_name: string
    site_description: string
    timezone: string
    language: string
    maintenance_mode: boolean
  }
  security: {
    password_min_length: number
    password_require_uppercase: boolean
    password_require_numbers: boolean
    password_require_symbols: boolean
    session_timeout: number
    max_login_attempts: number
    lockout_duration: number
  }
  email: {
    smtp_host: string
    smtp_port: number
    smtp_username: string
    smtp_password: string
    from_email: string
    from_name: string
  }
  database: {
    backup_enabled: boolean
    backup_frequency: string
    backup_retention: number
    maintenance_window: string
  }
  notifications: {
    email_notifications: boolean
    push_notifications: boolean
    sms_notifications: boolean
    notification_retention: number
  }
  storage: {
    max_upload_size: number
    allowed_file_types: string[]
    storage_provider: string
    storage_path: string
  }
  api: {
    rate_limit: number
    rate_limit_window: number
    cors_origins: string[]
    api_version: string
  }
}

export default function SystemConfigurationPage() {
  const [config, setConfig] = useState<SystemConfig | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [showRestartModal, setShowRestartModal] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    loadConfiguration()
  }, [])

  const loadConfiguration = async () => {
    setLoading(true)
    try {
      const response = await api.get('/system/config')
      setConfig(response.data)
    } catch (error) {
      console.error('Error loading configuration:', error)
      
      // Mock data
      setConfig({
        general: {
          site_name: 'Agri Intel Dashboard',
          site_description: 'Plateforme d\'analyse agricale intelligente',
          timezone: 'Africa/Lome',
          language: 'fr',
          maintenance_mode: false
        },
        security: {
          password_min_length: 8,
          password_require_uppercase: true,
          password_require_numbers: true,
          password_require_symbols: false,
          session_timeout: 3600,
          max_login_attempts: 5,
          lockout_duration: 900
        },
        email: {
          smtp_host: 'smtp.example.com',
          smtp_port: 587,
          smtp_username: 'noreply@agri-intel.com',
          smtp_password: '••••••••',
          from_email: 'noreply@agri-intel.com',
          from_name: 'Agri Intel'
        },
        database: {
          backup_enabled: true,
          backup_frequency: 'daily',
          backup_retention: 30,
          maintenance_window: '02:00-04:00'
        },
        notifications: {
          email_notifications: true,
          push_notifications: true,
          sms_notifications: false,
          notification_retention: 90
        },
        storage: {
          max_upload_size: 10485760, // 10MB
          allowed_file_types: ['jpg', 'jpeg', 'png', 'pdf', 'csv', 'xlsx'],
          storage_provider: 'local',
          storage_path: '/var/www/uploads'
        },
        api: {
          rate_limit: 1000,
          rate_limit_window: 3600,
          cors_origins: ['https://app.agri-intel.com', 'https://admin.agri-intel.com'],
          api_version: 'v1'
        }
      })
    } finally {
      setLoading(false)
    }
  }

  const saveConfiguration = async () => {
    if (!config) return
    
    setSaving(true)
    try {
      await api.put('/system/config', config)
      alert('Configuration enregistrée avec succès')
    } catch (error: any) {
      alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.detail || 'Erreur inconnue'))
    } finally {
      setSaving(false)
    }
  }

  const restartSystem = async () => {
    try {
      await api.post('/system/restart')
      setShowRestartModal(false)
      alert('Redémarrage du système lancé')
    } catch (error: any) {
      alert('Erreur lors du redémarrage: ' + (error.response?.data?.detail || 'Erreur inconnue'))
    }
  }

  const updateConfig = (section: keyof SystemConfig, field: string, value: any) => {
    if (!config) return
    
    setConfig({
      ...config,
      [section]: {
        ...config[section],
        [field]: value
      }
    })
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const tabs = [
    { id: 'general', label: 'Général', icon: Settings },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'database', label: 'Base de données', icon: Database },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'storage', label: 'Stockage', icon: HardDrive },
    { id: 'api', label: 'API', icon: Plug }
  ]

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Configuration Système</h1>
                <p className="text-gray-600 mt-1">
                  Gérez les paramètres globaux de la plateforme
                </p>
              </div>
              <div className="flex space-x-3">
                <Button variant="secondary" onClick={loadConfiguration}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualiser
                </Button>
                <Button onClick={() => setShowRestartModal(true)} variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Redémarrer
                </Button>
                <Button onClick={saveConfiguration} disabled={saving}>
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Enregistrement...' : 'Enregistrer'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {config && (
            <div className="bg-white rounded-lg shadow">
              {/* Tabs */}
              <div className="border-b">
                <nav className="flex space-x-8 px-6" aria-label="Tabs">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {tab.label}
                      </button>
                    )
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {/* General Settings */}
                {activeTab === 'general' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Paramètres généraux</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                                    <Input
                                                                      value={config.general?.site_name ?? ''}
                                                                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('general', 'site_name', e.target.value)}
                                                                      label="Nom du site"
                                                                    />                      <Input
                        value={config.general?.site_description ?? ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('general', 'site_description', e.target.value)}
                        label="Description du site"
                      />
                      <Select
                        value={config.general?.timezone ?? ''}
                        onValueChange={(value) => updateConfig('general', 'timezone', value)}
                      >
                        <SelectTrigger label="Fuseau horaire">
                          <SelectValue placeholder="Sélectionner un fuseau horaire" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'Africa/Lome', label: 'Afrique/Lomé' },
                            { value: 'Africa/Accra', label: 'Afrique/Accra' },
                            { value: 'Africa/Abidjan', label: 'Afrique/Abidjan' },
                            { value: 'Europe/Paris', label: 'Europe/Paris' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={config.general?.language ?? ''}
                        onValueChange={(value) => updateConfig('general', 'language', value)}
                      >
                        <SelectTrigger label="Langue">
                          <SelectValue placeholder="Sélectionner une langue" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'fr', label: 'Français' },
                            { value: 'en', label: 'English' },
                            { value: 'pt', label: 'Português' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                                            </div>
                                            <div className="mt-4">
                                              <label className="flex items-center">
                                                <input
                                                  type="checkbox"
                                                  checked={config.general?.maintenance_mode ?? false}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('general', 'maintenance_mode', e.target.checked)}
                                                  className="mr-2"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Mode maintenance</span>
                                              </label>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* Security Settings */}
                                      {activeTab === 'security' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Politique de mot de passe</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        type="number"
                        value={config.security.password_min_length}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'password_min_length', parseInt(e.target.value))}
                      />
                                              <div></div>
                                              <div className="space-y-3">
                                                <label className="flex items-center">
                                                  <input
                                                    type="checkbox"
                                                    checked={config.security.password_require_uppercase}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'password_require_uppercase', e.target.checked)}
                                                    className="mr-2"
                                                  />
                                                  <span className="text-sm font-medium text-gray-700">Requiert des majuscules</span>
                                                </label>
                                                <label className="flex items-center">
                                                  <input
                                                    type="checkbox"
                                                    checked={config.security.password_require_numbers}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'password_require_numbers', e.target.checked)}
                                                    className="mr-2"
                                                  />
                                                  <span className="text-sm font-medium text-gray-700">Requiert des chiffres</span>
                                                </label>
                                                <label className="flex items-center">
                                                  <input
                                                    type="checkbox"
                                                    checked={config.security.password_require_symbols}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'password_require_symbols', e.target.checked)}
                                                    className="mr-2"
                                                  />
                                                  <span className="text-sm font-medium text-gray-700">Requiert des symboles</span>
                                                </label>
                                              </div>
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Sécurité de session</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Input
                        type="number"
                        value={config.security.session_timeout}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'session_timeout', parseInt(e.target.value))}
                      />
                      <Input
                        type="number"
                        value={config.security.max_login_attempts}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'max_login_attempts', parseInt(e.target.value))}
                      />
                      <Input
                        type="number"
                        value={config.security.lockout_duration}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('security', 'lockout_duration', parseInt(e.target.value))}
                      />
                                            </div>
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* Email Settings */}
                                      {activeTab === 'email' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Configuration SMTP</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                              <Input
                                                value={config.email.smtp_host}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'smtp_host', e.target.value)}
                                              />
                      <Input
                        type="number"
                        value={config.email.smtp_port}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'smtp_port', parseInt(e.target.value))}
                      />
                                              <Input
                                                value={config.email.smtp_username}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'smtp_username', e.target.value)}
                                              />
                      <Input
                        type="password"
                        value={config.email.smtp_password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'smtp_password', e.target.value)}
                      />
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Expéditeur</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        value={config.email.from_email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'from_email', e.target.value)}
                      />
                      <Input
                        value={config.email.from_name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('email', 'from_name', e.target.value)}
                      />
                                            </div>
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* Database Settings */}
                                      {activeTab === 'database' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Sauvegardes</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                              <div className="space-y-3">
                                                <label className="flex items-center">
                                                  <input
                                                    type="checkbox"
                                                    checked={config.database.backup_enabled}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('database', 'backup_enabled', e.target.checked)}
                                                    className="mr-2"
                                                  />
                                                  <span className="text-sm font-medium text-gray-700">Sauvegardes activées</span>
                                                </label>
                                              </div>
                      <Select
                        value={config.database.backup_frequency}
                        onValueChange={(value) => updateConfig('database', 'backup_frequency', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'daily', label: 'Quotidien' },
                            { value: 'weekly', label: 'Hebdomadaire' },
                            { value: 'monthly', label: 'Mensuel' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        value={config.database.backup_retention}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('database', 'backup_retention', parseInt(e.target.value))}
                      />
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Fenêtre de maintenance</h3>
                      <Input
                        value={config.database.maintenance_window}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('database', 'maintenance_window', e.target.value)}
                        placeholder="02:00-04:00"
                      />
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* Notifications Settings */}
                                      {activeTab === 'notifications' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Canaux de notification</h3>
                                            <div className="space-y-3">
                                              <label className="flex items-center">
                                                <input
                                                  type="checkbox"
                                                  checked={config.notifications.email_notifications}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('notifications', 'email_notifications', e.target.checked)}
                                                  className="mr-2"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Notifications par email</span>
                                              </label>
                                              <label className="flex items-center">
                                                <input
                                                  type="checkbox"
                                                  checked={config.notifications.push_notifications}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('notifications', 'push_notifications', e.target.checked)}
                                                  className="mr-2"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Notifications push</span>
                                              </label>
                                              <label className="flex items-center">
                                                <input
                                                  type="checkbox"
                                                  checked={config.notifications.sms_notifications}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('notifications', 'sms_notifications', e.target.checked)}
                                                  className="mr-2"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Notifications SMS</span>
                                              </label>
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Rétention</h3>
                      <Input
                        type="number"
                        value={config.notifications.notification_retention}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('notifications', 'notification_retention', parseInt(e.target.value))}
                      />
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* Storage Settings */}
                                      {activeTab === 'storage' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Limites de stockage</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        type="number"
                        value={config.storage.max_upload_size}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('storage', 'max_upload_size', parseInt(e.target.value))}
                      />
                                              <div className="text-xs text-gray-500 mt-1">
                                                Actuellement: {formatBytes(config.storage.max_upload_size)}
                                              </div>
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Types de fichiers autorisés</h3>
                      <Input
                        value={config.storage.allowed_file_types.join(', ')}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('storage', 'allowed_file_types', e.target.value.split(',').map(s => s.trim()))}
                      />
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Configuration du stockage</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Select
                        value={config.storage.storage_provider}
                        onValueChange={(value) => updateConfig('storage', 'storage_provider', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Provider" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'local', label: 'Stockage local' },
                            { value: 's3', label: 'Amazon S3' },
                            { value: 'gcs', label: 'Google Cloud Storage' },
                            { value: 'azure', label: 'Azure Blob Storage' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        value={config.storage.storage_path}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('storage', 'storage_path', e.target.value)}
                      />
                                            </div>
                                          </div>
                                        </div>
                                      )}
                      
                                      {/* API Settings */}
                                      {activeTab === 'api' && (
                                        <div className="space-y-6">
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Limites de taux</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        type="number"
                        value={config.api.rate_limit}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('api', 'rate_limit', parseInt(e.target.value))}
                      />
                      <Input
                        type="number"
                        value={config.api.rate_limit_window}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('api', 'rate_limit_window', parseInt(e.target.value))}
                      />
                                            </div>
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Origines CORS</h3>
                      <Input
                        value={config.api.cors_origins.join(', ')}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('api', 'cors_origins', e.target.value.split(',').map(s => s.trim()))}
                      />
                                          </div>
                      
                                          <div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-4">Version API</h3>
                      <Input
                        value={config.api.api_version}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('api', 'api_version', e.target.value)}
                        readOnly
                      />
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                      
                              {/* Restart Modal */}
                              <Modal
                                open={showRestartModal}
                                onClose={() => setShowRestartModal(false)}
                                title="Redémarrer le système"
                              >
                                <div className="space-y-4">
                                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                    <div className="flex">
                                      <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                                      <div className="text-sm text-yellow-700">
                                        <strong>Attention:</strong> Le redémarrage du système entraînera une interruption 
                                        temporaire du service. Tous les utilisateurs seront déconnectés.
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <p className="text-gray-700">
                                    Êtes-vous sûr de vouloir redémarrer le système ? Cette action ne peut pas être annulée.
                                  </p>
                                  
                                  <div className="flex justify-end space-x-3 pt-4">
                                    <Button variant="secondary" onClick={() => setShowRestartModal(false)}>
                                      Annuler
                                    </Button>
                                    <Button variant="default" onClick={restartSystem}>
                                      Redémarrer
                                    </Button>
                                  </div>
                                </div>
                              </Modal>
                            </div>
                          </AppLayout>
                        )
                      }
                      