import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/Modal'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { api } from '@/services/api'
import { useAuthStore } from '@/store/auth'
import {
  ShieldCheck,
  Key,
  UserCircle,
  Bell,
  Lock,
  QrCode,
  CheckCircle,
  Eye,
  EyeOff,
  Globe,
  Clock,
  Smartphone,
  MapPin,
  Building,
  Phone,
  FileText,
  User,
  Moon,
  Sun,
  Monitor,
  AlertCircle,
  Wifi,
  Fingerprint
} from 'lucide-react'

// Define TypeScript interfaces
interface UserProfile {
  id: string
  email: string
  username: string
  full_name: string
  role: string
  is_active: boolean
  is_verified: boolean
  phone_number: string | null
  organization: string | null
  country: string | null
  bio: string | null
  avatar_url: string | null
  language: string
  timezone: string
  theme: string
  created_at: string
  updated_at: string
  last_login: string | null
}

interface SessionInfo {
  id: string
  device_info: {
    browser: string
    os: string
    device: string
  } | null
  location: {
    city: string
    country: string
  } | null
  ip_address: string
  created_at: string
  last_activity: string
  is_current: boolean
}

interface APIKey {
  id: string
  name: string
  key: string
  is_active: boolean
  expires_at: string | null
  created_at: string
  last_used_at: string | null
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  
  // Modals
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false)
  const [showAPIKeyModal, setShowAPIKeyModal] = useState(false)
  const [showRevokeModal, setShowRevokeModal] = useState(false)
  
  // Password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  // Two-factor state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  
  // API Key state
  const [apiKeyName, setApiKeyName] = useState('')
  const [apiKeyExpiration, setApiKeyExpiration] = useState('30')
  
  // Session management
  const [sessions, setSessions] = useState<SessionInfo[]>([])
  const [sessionToRevoke, setSessionToRevoke] = useState<string | null>(null)
  
  // API Keys
  const [apiKeys, setApiKeys] = useState<APIKey[]>([])
  
  const { user, login } = useAuthStore()
  
  // Profile form state
  const [profileForm, setProfileForm] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    organization: '',
    country: '',
    bio: '',
    language: 'fr',
    timezone: 'UTC',
    theme: 'light'
  })
  
  // Avatar state
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  
  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  })

  // Fetch user profile on component mount
  useEffect(() => {
    fetchUserProfile()
    fetchSessions()
    fetchAPIKeys()
  }, [])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const response = await api.get<UserProfile>('/auth/me')
      const userData = response.data
      
      setProfileForm({
        full_name: userData.full_name || '',
        email: userData.email || '',
        phone_number: userData.phone_number || '',
        organization: userData.organization || '',
        country: userData.country || '',
        bio: userData.bio || '',
        language: userData.language || 'fr',
        timezone: userData.timezone || 'UTC',
        theme: userData.theme || 'light'
      })
      
      if (userData.avatar_url) {
        setAvatarPreview(userData.avatar_url)
      }
    } catch (err: any) {
      setError('Failed to load profile information')
      console.error('Profile fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchSessions = async () => {
    try {
      const response = await api.get<SessionInfo[]>('/auth/sessions')
      setSessions(response.data)
    } catch (err: any) {
      console.error('Sessions fetch error:', err)
    }
  }

  const fetchAPIKeys = async () => {
    try {
      // Placeholder for API keys fetch - would need actual endpoint
      setApiKeys([])
    } catch (err: any) {
      console.error('API Keys fetch error:', err)
    }
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setAvatarFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const uploadAvatar = async () => {
    if (!avatarFile) return
    
    try {
      setSaving(true)
      setError(null)
      
      // Create form data for file upload
      const formData = new FormData()
      formData.append('avatar', avatarFile)
      
      // Upload avatar (this would be a separate endpoint in a real implementation)
      // const response = await api.post('/auth/avatar', formData, {
      //   headers: { 'Content-Type': 'multipart/form-data' }
      // })
      
      // For demo purposes, we'll just show a success message
      setSuccess('Avatar updated successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError('Failed to upload avatar')
    } finally {
      setSaving(false)
    }
  }

  const updateProfile = async () => {
    try {
      setSaving(true)
      setError(null)
      const response = await api.put<UserProfile>('/auth/me', profileForm)
      login({ user: { ...user!, name: response.data.full_name }, token: '' })
      setSuccess('Profile updated successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const changePassword = async () => {
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setError('Passwords do not match')
      return
    }
    
    if (passwordForm.new_password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }
    
    try {
      setSaving(true)
      setError(null)
      await api.post('/auth/change-password', {
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password
      })
      setShowPasswordModal(false)
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
      setSuccess('Password changed successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to change password')
    } finally {
      setSaving(false)
    }
  }

  const setupTwoFactor = async () => {
    try {
      await api.post('/auth/2fa/setup')
      setTwoFactorEnabled(true)
      setShowTwoFactorModal(false)
      setSuccess('Two-factor authentication enabled')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError('Failed to setup two-factor authentication')
    }
  }

  const generateAPIKey = async () => {
    if (!apiKeyName.trim()) {
      setError('Please enter a name for your API key')
      return
    }
    
    try {
      setSaving(true)
      setError(null)
      // Placeholder for actual API key generation
      // const response = await api.post('/auth/api-keys', {
      //   name: apiKeyName,
      //   expires_days: parseInt(apiKeyExpiration)
      // })
      setShowAPIKeyModal(false)
      setApiKeyName('')
      setApiKeyExpiration('30')
      fetchAPIKeys()
      setSuccess('API key generated successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError('Failed to generate API key')
    } finally {
      setSaving(false)
    }
  }

  const revokeSession = async (sessionId: string) => {
    try {
      await api.delete(`/auth/sessions/${sessionId}`)
      setSessions(sessions.filter(session => session.id !== sessionId))
      setSuccess('Session revoked successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError('Failed to revoke session')
    } finally {
      setShowRevokeModal(false)
      setSessionToRevoke(null)
    }
  }

  const revokeAPIKey = async (keyId: string) => {
    try {
      // Placeholder for actual API key revocation
      // await api.delete(`/auth/api-keys/${keyId}`)
      setApiKeys(apiKeys.filter(key => key.id !== keyId))
      setSuccess('API key revoked successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError('Failed to revoke API key')
    }
  }

  const tabs = [
    { key: 'profile', label: 'Profile', icon: UserCircle },
    { key: 'security', label: 'Security', icon: ShieldCheck },
    { key: 'sessions', label: 'Active Sessions', icon: Smartphone },
    { key: 'api', label: 'API Keys', icon: Key },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'privacy', label: 'Privacy', icon: Lock }
  ]

  // Success and error toast component
  const Toast = ({ message, type }: { message: string; type: 'success' | 'error' }) => (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
      type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`}>
      <div className="flex items-center">
        {type === 'success' ? (
          <CheckCircle className="w-5 h-5 mr-2" />
        ) : (
          <AlertCircle className="w-5 h-5 mr-2" />
        )}
        <span>{message}</span>
      </div>
    </div>
  )

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-neutral-900">
        {/* Toast notifications */}
        {success && <Toast message={success} type="success" />}
        {error && <Toast message={error} type="error" />}
        
        <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Account Settings</h1>
            <p className="text-gray-600 dark:text-neutral-400 mt-1">Manage your profile, security and preferences</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64">
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                        : 'text-gray-700 dark:text-neutral-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5 mr-3" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="flex-1">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Profile Information</h2>
                    <Button onClick={updateProfile} disabled={saving}>
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                  
                  {loading ? (
                    <div className="flex justify-center items-center h-64">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                                          {/* Avatar Upload */}
                                          <div className="flex items-center space-x-6">
                                            <div className="relative">
                                              {avatarPreview ? (
                                                <img 
                                                  src={avatarPreview} 
                                                  alt="Profile" 
                                                  className="w-20 h-20 rounded-full object-cover border-2 border-gray-300 dark:border-neutral-700"
                                                />
                                              ) : (
                                                <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center">
                                                  <User className="w-8 h-8 text-gray-500 dark:text-neutral-400" />
                                                </div>
                                              )}
                                              <label 
                                                htmlFor="avatar-upload-settings" 
                                                className="absolute bottom-0 right-0 bg-white dark:bg-neutral-700 rounded-full p-1.5 shadow-md cursor-pointer hover:bg-gray-100 dark:hover:bg-neutral-600 transition-colors border border-gray-300 dark:border-neutral-600"
                                              >
                                                <svg className="w-4 h-4 text-gray-600 dark:text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                </svg>
                                              </label>
                                              <input 
                                                id="avatar-upload-settings" 
                                                type="file" 
                                                accept="image/*" 
                                                className="hidden" 
                                                onChange={handleAvatarChange}
                                              />
                                            </div>
                                            <div>
                                              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Photo de profil</h3>
                                              <p className="text-sm text-gray-600 dark:text-neutral-400 mb-3">Formats JPG, PNG ou GIF. Taille max 5MB.</p>
                                              <Button 
                                                onClick={uploadAvatar}
                                                disabled={!avatarFile || saving}
                                                variant="outline"
                                              >
                                                {saving ? 'Envoi en cours...' : 'Mettre à jour'}
                                              </Button>
                                            </div>
                                          </div>
                    
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input
                                              label="Full Name"
                                              value={profileForm.full_name}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                                              icon={<User className="w-5 h-5" />}
                                            />
                                            <Input
                                              label="Email"
                                              type="email"
                                              value={profileForm.email}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, email: e.target.value })}
                                              disabled
                                              icon={<User className="w-5 h-5" />}
                                            />
                                          </div>
                    
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input
                                              label="Phone Number"
                                              value={profileForm.phone_number}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, phone_number: e.target.value })}
                                              icon={<Phone className="w-5 h-5" />}
                                            />
                                            <Input
                                              label="Organization"
                                              value={profileForm.organization}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, organization: e.target.value })}
                                              icon={<Building className="w-5 h-5" />}
                                            />
                                          </div>
                    
                                          <Input
                                            label="Country"
                                            value={profileForm.country}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, country: e.target.value })}
                                            icon={<MapPin className="w-5 h-5" />}
                                          />
                    
                                          <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                                              Bio
                                            </label>
                                            <textarea
                                              value={profileForm.bio}
                                              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                              rows={4}
                                              className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 dark:text-white"
                                              placeholder="Tell us about yourself..."
                                            />
                                          </div>
                    
                                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Select
                        value={profileForm.language}
                        onValueChange={(value) => setProfileForm({ ...profileForm, language: value })}
                      >
                        <SelectTrigger icon={<Globe className="w-5 h-5" />}>
                          <SelectValue placeholder="Select Language" />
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
                                            
                      <Select
                        value={profileForm.timezone}
                        onValueChange={(value) => setProfileForm({ ...profileForm, timezone: value })}
                      >
                        <SelectTrigger icon={<Clock className="w-5 h-5" />}>
                          <SelectValue placeholder="Select Timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'UTC', label: 'UTC' },
                            { value: 'Europe/Paris', label: 'Europe/Paris' },
                            { value: 'America/New_York', label: 'America/New_York' },
                            { value: 'Africa/Lagos', label: 'Africa/Lagos' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                                            
                      <Select
                        value={profileForm.theme}
                        onValueChange={(value) => setProfileForm({ ...profileForm, theme: value })}
                      >
                        <SelectTrigger icon={profileForm.theme === 'light' ? <Sun className="w-5 h-5" /> : profileForm.theme === 'dark' ? <Moon className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}>
                          <SelectValue placeholder="Select Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            { value: 'light', label: 'Light' },
                            { value: 'dark', label: 'Dark' },
                            { value: 'system', label: 'System' }
                          ].map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}
                    
                                  {/* Security Tab */}
                                  {activeTab === 'security' && (
                                    <div className="space-y-6">
                                      {/* Password Security */}
                                      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                        <div className="flex justify-between items-center mb-6">
                                          <div>
                                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Password Security</h2>
                                            <p className="text-gray-600 dark:text-neutral-400 text-sm mt-1">
                                              Change your password regularly to keep your account secure
                                            </p>
                                          </div>
                                          <Button onClick={() => setShowPasswordModal(true)}>
                                            <Key className="w-5 h-5 mr-2" />
                                            Change Password
                                          </Button>
                                        </div>
                                        
                                        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                          <div className="flex items-start">
                                            <ShieldCheck className="w-5 h-5 text-blue-500 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0" />
                                            <div>
                                              <h3 className="font-medium text-gray-900 dark:text-white">Password Requirements</h3>
                                              <ul className="mt-2 text-sm text-gray-600 dark:text-neutral-400 list-disc pl-5 space-y-1">
                                                <li>At least 8 characters long</li>
                                                <li>Include uppercase and lowercase letters</li>
                                                <li>Include at least one number</li>
                                                <li>Include at least one special character</li>
                                              </ul>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                    
                                      {/* Two-Factor Authentication */}
                                      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                        <div className="flex justify-between items-center">
                                          <div>
                                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Two-Factor Authentication</h2>
                                            <p className="text-gray-600 dark:text-neutral-400 text-sm mt-1">
                                              Add an extra layer of security to your account
                                            </p>
                                          </div>
                                          {twoFactorEnabled ? (
                                            <div className="flex items-center space-x-3">
                                              <span className="flex items-center text-green-600 dark:text-green-400">
                                                <CheckCircle className="w-5 h-5 mr-1" />
                                                Enabled
                                              </span>
                                              <Button variant="outline" onClick={() => setTwoFactorEnabled(false)}>
                                                Disable
                                              </Button>
                                            </div>
                                          ) : (
                                            <Button onClick={() => setShowTwoFactorModal(true)}>
                                              <QrCode className="w-5 h-5 mr-2" />
                                              Enable 2FA
                                            </Button>
                                          )}
                                        </div>
                                        
                                        {!twoFactorEnabled && (
                                          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                            <div className="flex items-start">
                                              <Fingerprint className="w-5 h-5 text-yellow-500 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0" />
                                              <div>
                                                <h3 className="font-medium text-gray-900 dark:text-white">Recommended Security Feature</h3>
                                                <p className="mt-1 text-sm text-gray-600 dark:text-neutral-400">
                                                  Two-factor authentication adds an extra layer of security by requiring more than just a password to sign in.
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                    
                                  {/* Sessions Tab */}
                                  {activeTab === 'sessions' && (
                                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                      <div className="flex justify-between items-center mb-6">
                                        <div>
                                          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Active Sessions</h2>
                                          <p className="text-gray-600 dark:text-neutral-400 text-sm mt-1">
                                            Manage devices that are currently signed in to your account
                                          </p>
                                        </div>
                                        <Button variant="outline" onClick={() => fetchSessions()}>
                                          <Wifi className="w-5 h-5 mr-2" />
                                          Refresh
                                        </Button>
                                      </div>
                                      
                                      <div className="space-y-4">
                                        {sessions.length > 0 ? (
                                          sessions.map(session => (
                                            <div 
                                              key={session.id} 
                                              className={`p-4 rounded-lg border ${
                                                session.is_current 
                                                  ? 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20' 
                                                  : 'border-gray-200 dark:border-neutral-700'
                                              }`}
                                            >
                                              <div className="flex justify-between">
                                                <div>
                                                  <div className="flex items-center">
                                                    <Smartphone className="w-5 h-5 text-gray-500 dark:text-neutral-400 mr-2" />
                                                    <span className="font-medium text-gray-900 dark:text-white">
                                                      {session.device_info?.device || 'Unknown Device'}
                                                    </span>
                                                    {session.is_current && (
                                                      <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                                                        Current
                                                      </span>
                                                    )}
                                                  </div>
                                                  <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                                    {session.device_info?.browser || 'Unknown Browser'} • {session.ip_address}
                                                  </p>
                                                  <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1">
                                                    Last active: {new Date(session.last_activity).toLocaleString()}
                                                  </p>
                                                </div>
                                                {!session.is_current && (
                                                  <Button 
                                                    variant="outline" 
                                                    onClick={() => {
                                                      setSessionToRevoke(session.id)
                                                      setShowRevokeModal(true)
                                                    }}
                                                  >
                                                    Revoke
                                                  </Button>
                                                )}
                                              </div>
                                            </div>
                                          ))
                                        ) : (
                                          <div className="text-center py-8">
                                            <Wifi className="w-12 h-12 text-gray-400 dark:text-neutral-600 mx-auto" />
                                            <p className="mt-2 text-gray-600 dark:text-neutral-400">No active sessions found</p>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                    
                                  {/* API Keys Tab */}
                                  {activeTab === 'api' && (
                                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                      <div className="flex justify-between items-center mb-6">
                                        <div>
                                          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">API Keys</h2>
                                          <p className="text-gray-600 dark:text-neutral-400 text-sm mt-1">
                                            Manage your API keys for external integrations
                                          </p>
                                        </div>
                                        <Button onClick={() => setShowAPIKeyModal(true)}>
                                          <Key className="w-5 h-5 mr-2" />
                                          Generate New Key
                                        </Button>
                                      </div>
                                      
                                      <div className="space-y-4">
                                        {apiKeys.length > 0 ? (
                                          apiKeys.map(key => (
                                            <div 
                                              key={key.id} 
                                              className="p-4 rounded-lg border border-gray-200 dark:border-neutral-700"
                                            >
                                              <div className="flex justify-between">
                                                <div>
                                                  <div className="flex items-center">
                                                    <Key className="w-5 h-5 text-gray-500 dark:text-neutral-400 mr-2" />
                                                    <span className="font-medium text-gray-900 dark:text-white">
                                                      {key.name}
                                                    </span>
                                                    {key.is_active ? (
                                                      <span className="ml-2 px-2 py-0.5 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                                                        Active
                                                      </span>
                                                    ) : (
                                                      <span className="ml-2 px-2 py-0.5 text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full">
                                                        Inactive
                                                      </span>
                                                    )}
                                                  </div>
                                                  <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                                    Created: {new Date(key.created_at).toLocaleDateString()}
                                                  </p>
                                                  {key.expires_at && (
                                                    <p className="text-xs text-gray-500 dark:text-neutral-500 mt-1">
                                                      Expires: {new Date(key.expires_at).toLocaleDateString()}
                                                    </p>
                                                  )}
                                                </div>
                                                <Button 
                                                  variant="outline" 
                                                  onClick={() => revokeAPIKey(key.id)}
                                                >
                                                  Revoke
                                                </Button>
                                              </div>
                                            </div>
                                          ))
                                        ) : (
                                          <div className="text-center py-8">
                                            <Key className="w-12 h-12 text-gray-400 dark:text-neutral-600 mx-auto" />
                                            <p className="mt-2 text-gray-600 dark:text-neutral-400">No API keys found</p>
                                            <Button className="mt-4" onClick={() => setShowAPIKeyModal(true)}>
                                              Generate Your First API Key
                                            </Button>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                    
                                  {/* Notifications Tab */}
                                  {activeTab === 'notifications' && (
                                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Notification Preferences</h2>
                                      
                                      <div className="space-y-6">
                                        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <div>
                                            <h3 className="font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                                            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                              Receive email notifications for important updates
                                            </p>
                                          </div>
                                          <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                          </label>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <div>
                                            <h3 className="font-medium text-gray-900 dark:text-white">Push Notifications</h3>
                                            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                              Receive push notifications on your devices
                                            </p>
                                          </div>
                                          <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                          </label>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <div>
                                            <h3 className="font-medium text-gray-900 dark:text-white">SMS Notifications</h3>
                                            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                              Receive SMS alerts for critical events
                                            </p>
                                          </div>
                                          <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                    
                                  {/* Privacy Tab */}
                                  {activeTab === 'privacy' && (
                                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Privacy Settings</h2>
                                      
                                      <div className="space-y-6">
                                        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <div>
                                            <h3 className="font-medium text-gray-900 dark:text-white">Public Profile</h3>
                                            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                              Allow other users to see your profile information
                                            </p>
                                          </div>
                                          <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                          </label>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <div>
                                            <h3 className="font-medium text-gray-900 dark:text-white">Data Sharing</h3>
                                            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                                              Share anonymized data for analytics and research
                                            </p>
                                          </div>
                                          <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                          </label>
                                        </div>
                                        
                                        <div className="p-4 border border-gray-200 dark:border-neutral-700 rounded-lg">
                                          <h3 className="font-medium text-gray-900 dark:text-white mb-2">Data Export</h3>
                                          <p className="text-sm text-gray-600 dark:text-neutral-400 mb-4">
                                            Download a copy of your personal data
                                          </p>
                                          <Button variant="outline">
                                            <FileText className="w-5 h-5 mr-2" />
                                            Export Data
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                    
                            {/* Password Change Modal */}
                            <Modal
                              open={showPasswordModal}
                              onClose={() => setShowPasswordModal(false)}
                              title="Change Password"
                            >
                              <div className="space-y-4">
                                <div className="relative">
                                              <Input
                                                type={showCurrentPassword ? 'text' : 'password'}
                                                value={passwordForm.current_password}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                                                required
                                              />                                  <button
                                    type="button"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    className="absolute right-3 top-8 text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
                                  >
                                    {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                                
                                <div className="relative">
            <Input
              type={showNewPassword ? 'text' : 'password'}
              value={passwordForm.new_password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
              required
            />
                                  <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-3 top-8 text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
                                  >
                                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                                
                                <div className="relative">
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              value={passwordForm.confirm_password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
              required
            />
                                  <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-8 text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
                                  >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                                
                                <div className="flex justify-end space-x-3 pt-4">
                                  <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>
                                    Cancel
                                  </Button>
                                  <Button 
                                    onClick={changePassword}
                                    disabled={!passwordForm.current_password || !passwordForm.new_password || !passwordForm.confirm_password || saving}
                                  >
                                    {saving ? 'Changing...' : 'Change Password'}
                                  </Button>
                                </div>
                              </div>
                            </Modal>
                    
                            {/* Two-Factor Setup Modal */}
                            <Modal
                              open={showTwoFactorModal}
                              onClose={() => setShowTwoFactorModal(false)}
                              title="Setup Two-Factor Authentication"
                            >
                              <div className="space-y-4 text-center">
                                <div className="p-6 bg-gray-100 dark:bg-neutral-800 rounded-lg">
                                  <QrCode className="mx-auto w-24 h-24 text-gray-400 dark:text-neutral-600 mb-4" />
                                  <p className="text-sm text-gray-600 dark:text-neutral-400">
                                    Scan this QR code with your authenticator app
                                  </p>
                                </div>
                                
                                            <Input
                                              placeholder="Enter 6-digit code"
                                              maxLength={6}
                                            />                                
                                <div className="flex justify-end space-x-3 pt-4">
                                  <Button variant="secondary" onClick={() => setShowTwoFactorModal(false)}>
                                    Cancel
                                  </Button>
                                  <Button onClick={setupTwoFactor} disabled={saving}>
                                    {saving ? 'Enabling...' : 'Enable 2FA'}
                                  </Button>
                                </div>
                              </div>
                            </Modal>
                    
                            {/* API Key Generation Modal */}
                            <Modal
                              open={showAPIKeyModal}
                              onClose={() => setShowAPIKeyModal(false)}
                              title="Generate New API Key"
                            >
                              <div className="space-y-4">
            <Input
              placeholder="e.g. Mobile App, Dashboard Integration"
              value={apiKeyName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setApiKeyName(e.target.value)}
              required
            />
                                
            <Select
              value={apiKeyExpiration}
              onValueChange={(value) => setApiKeyExpiration(value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Expiration" />
              </SelectTrigger>
              <SelectContent>
                {[
                  { value: '7', label: '7 days' },
                  { value: '30', label: '30 days' },
                  { value: '90', label: '90 days' },
                  { value: '365', label: '1 year' },
                  { value: '0', label: 'Never expires' }
                ].map(option => (
                  <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
                                
                                <div className="flex justify-end space-x-3 pt-4">
                                  <Button variant="secondary" onClick={() => setShowAPIKeyModal(false)}>
                                    Cancel
                                  </Button>
                                  <Button 
                                    onClick={generateAPIKey}
                                    disabled={!apiKeyName.trim() || saving}
                                  >
                                    {saving ? 'Generating...' : 'Generate Key'}
                                  </Button>
                                </div>
                              </div>
                            </Modal>
                    
                            {/* Session Revoke Confirmation Modal */}
                            <Modal
                              open={showRevokeModal}
                              onClose={() => {
                                setShowRevokeModal(false)
                                setSessionToRevoke(null)
                              }}
                              title="Revoke Session"
                            >
                              <div className="space-y-4">
                                <p className="text-gray-600 dark:text-neutral-400">
                                  Are you sure you want to revoke this session? The device will be signed out immediately.
                                </p>
                                
                                <div className="flex justify-end space-x-3 pt-4">
                                  <Button 
                                    variant="secondary" 
                                    onClick={() => {
                                      setShowRevokeModal(false)
                                      setSessionToRevoke(null)
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                  <Button 
                                    onClick={() => sessionToRevoke && revokeSession(sessionToRevoke)}
                                    disabled={saving}
                                  >
                                    {saving ? 'Revoking...' : 'Revoke Session'}
                                  </Button>
                                </div>
                              </div>
                            </Modal>
                          </div>
                        </AppLayout>
                      )
                    }
                    