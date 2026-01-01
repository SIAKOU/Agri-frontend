import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { api } from '@/services/api'
import { useAuthStore } from '@/store/auth'
import { UserAvatar } from '@/components/users/UserAvatar'
import {
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  Globe,
  Clock,
  Sun,
  Moon,
  Monitor,
  Camera,
  Save,
  AlertCircle
} from 'lucide-react'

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

export default function ProfilePage() {
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  
  const { user, login } = useAuthStore()
  
  // Profile form state
  const [profileForm, setProfileForm] = useState({
    full_name: '',
    username: '',
    email: '',
    phone_number: '',
    organization: '',
    country: '',
    bio: '',
    language: 'fr',
    timezone: 'UTC',
    theme: 'light'
  })

  // Fetch user profile on component mount
  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const response = await api.get<UserProfile>('/auth/me')
      const userData = response.data
      
      setProfileForm({
        full_name: userData.full_name || '',
        username: userData.username || '',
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

  const updateProfile = async () => {
    try {
      setSaving(true)
      setError(null)
      
      // Update profile data
      const response = await api.put<UserProfile>('/auth/me', profileForm)
      
      // Update auth store with new user data
      login({ user: { ...user!, name: response.data.full_name }, token: '' })
      
      setSuccess('Profile updated successfully')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update profile')
    } finally {
      setSaving(false)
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

  // Toast component for notifications
  const Toast = ({ message, type }: { message: string; type: 'success' | 'error' }) => (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
      type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`}>
      <div className="flex items-center">
        {type === 'success' ? (
          <Save className="w-5 h-5 mr-2" />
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
            <p className="text-gray-600 dark:text-neutral-400 mt-1">Manage your personal information and preferences</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <UserAvatar 
                      name={profileForm.full_name || user?.name || 'User'} 
                      src={avatarPreview || undefined} 
                      size="lg" 
                    />
                    <label 
                      htmlFor="avatar-upload" 
                      className="absolute bottom-0 right-0 bg-white dark:bg-neutral-700 rounded-full p-2 shadow-md cursor-pointer hover:bg-gray-100 dark:hover:bg-neutral-600 transition-colors"
                    >
                      <Camera className="w-4 h-4 text-gray-600 dark:text-neutral-300" />
                    </label>
                    <input 
                      id="avatar-upload" 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleAvatarChange}
                    />
                  </div>
                  
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-4">
                    {profileForm.full_name || user?.name || 'User'}
                  </h2>
                  <p className="text-gray-600 dark:text-neutral-400">
                    {user?.role === 'admin' ? 'Administrator' : 'User'}
                  </p>
                  
                  <div className="mt-4 w-full">
                    <Button 
                      className="w-full" 
                      onClick={uploadAvatar}
                      disabled={!avatarFile || saving}
                    >
                      {saving ? 'Saving...' : 'Save Avatar'}
                    </Button>
                  </div>
                  
                  <div className="mt-6 w-full space-y-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-neutral-400">
                      <Mail className="w-4 h-4 mr-2" />
                      <span>{profileForm.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-neutral-400">
                      <User className="w-4 h-4 mr-2" />
                      <span>{profileForm.username}</span>
                    </div>
                    {profileForm.phone_number && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-neutral-400">
                        <Phone className="w-4 h-4 mr-2" />
                        <span>{profileForm.phone_number}</span>
                      </div>
                    )}
                    {profileForm.organization && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-neutral-400">
                        <Building className="w-4 h-4 mr-2" />
                        <span>{profileForm.organization}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Form */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Profile Information</h2>
                  <Button onClick={updateProfile} disabled={saving}>
                    <Save className="w-5 h-5 mr-2" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
                
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        value={profileForm.full_name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                        icon={<User className="w-5 h-5" />}
                      />
                      <Input
                        value={profileForm.username}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, username: e.target.value })}
                        icon={<User className="w-5 h-5" />}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        type="email"
                        value={profileForm.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, email: e.target.value })}
                        disabled
                        icon={<Mail className="w-5 h-5" />}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        value={profileForm.phone_number}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, phone_number: e.target.value })}
                        icon={<Phone className="w-5 h-5" />}
                      />
                      <Input
                        value={profileForm.organization}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileForm({ ...profileForm, organization: e.target.value })}
                        icon={<Building className="w-5 h-5" />}
                      />
                    </div>

                    <Input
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
                        icon={<Globe className="w-5 h-5" />}
                      >
                        {[
                          { value: 'fr', label: 'Français' },
                          { value: 'en', label: 'English' },
                          { value: 'pt', label: 'Português' }
                        ].map(option => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </Select>
                      
                      <Select
                        value={profileForm.timezone}
                        onValueChange={(value) => setProfileForm({ ...profileForm, timezone: value })}
                        icon={<Clock className="w-5 h-5" />}
                      >
                        {[
                          { value: 'UTC', label: 'UTC' },
                          { value: 'Europe/Paris', label: 'Europe/Paris' },
                          { value: 'America/New_York', label: 'America/New_York' },
                          { value: 'Africa/Lagos', label: 'Africa/Lagos' }
                        ].map(option => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </Select>
                      
                      <Select
                        value={profileForm.theme}
                        onValueChange={(value) => setProfileForm({ ...profileForm, theme: value })}
                        icon={profileForm.theme === 'light' ? <Sun className="w-5 h-5" /> : profileForm.theme === 'dark' ? <Moon className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                      >
                        {[
                          { value: 'light', label: 'Light' },
                          { value: 'dark', label: 'Dark' },
                          { value: 'system', label: 'System' }
                        ].map(option => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </Select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}