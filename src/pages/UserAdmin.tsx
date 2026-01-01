import { useState, useEffect } from 'react'
// Removed duplicate import line
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/Modal'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Loader } from '@/components/ui/Loader'
// import { api } from '@/services/api'
import {
  Users as UsersIcon,
  Search as MagnifyingGlassIcon,
  UserPlus as UserPlusIcon,
  Shield as ShieldCheckIcon,
  CheckCircle as CheckCircleIcon,
  BarChart3 as ChartBarIcon,
  Calendar as CalendarDaysIcon,
  Activity as ActivityIcon
} from 'lucide-react'

interface User {
  id: string
  email: string
  username: string
  full_name: string
  role: string
  is_active: boolean
  is_verified: boolean
  phone_number?: string
  organization?: string
  country?: string
  bio?: string
  avatar_url?: string
  language: string
  created_at: string
  updated_at: string
  last_login?: string
  last_activity?: string
  activity_score?: number
}

interface UserActivity {
  id: string
  user_id: string
  action: string
  description: string
  ip_address: string
  user_agent: string
  timestamp: string
}

interface UserStats {
  total_users: number
  active_users: number
  verified_users: number
  users_by_role: Record<string, number>
  users_by_country: Record<string, number>
  recent_registrations: User[]
  most_active_users: User[]
  inactive_users: User[]
}

export default function UserAdminPage() {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(false)
  const [showUserModal, setShowUserModal] = useState(false)
  const [showStatsModal, setShowStatsModal] = useState(false)
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedUserActivities, setSelectedUserActivities] = useState<UserActivity[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState<'name' | 'activity' | 'login'>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [totalPages] = useState(1)

  const [userForm, setUserForm] = useState({
    email: '',
    username: '',
    full_name: '',
    role: 'farmer',
    phone_number: '',
    organization: '',
    country: '',
    bio: '',
    language: 'fr',
    is_active: true,
    is_verified: false
  })

  useEffect(() => {
    // Mock data loading
    setStats({
      total_users: 150,
      active_users: 142,
      verified_users: 134,
      users_by_role: {
        farmer: 89,
        expert: 35,
        analyst: 18,
        admin: 8
      },
      users_by_country: {
        'Togo': 65,
        'Ghana': 42,
        'Bénin': 28,
        'Burkina Faso': 15
      },
      recent_registrations: [],
      most_active_users: [],
      inactive_users: []
    })
  }, [page, searchQuery, roleFilter, statusFilter])

  // Function removed and replaced with mock data in useEffect

  // Function removed and replaced with mock data in useEffect

  const createUser = async () => {
    try {
      setLoading(true)
      // Mock user creation
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Utilisateur créé avec succès (simulation)')
      setShowUserModal(false)
      resetForm()
    } catch (error: any) {
      alert('Erreur lors de la création')
    } finally {
      setLoading(false)
    }
  }

  const updateUser = async () => {
    if (!selectedUser) return
    try {
      setLoading(true)
      // Mock user update
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Utilisateur mis à jour avec succès (simulation)')
      setShowUserModal(false)
      resetForm()
    } catch (error: any) {
      alert('Erreur lors de la mise à jour')
    } finally {
      setLoading(false)
    }
  }

  // Function removed as it was unused

  // Function removed as it was unused

  // Function removed as it was unused

  // Function removed as it was unused

  const resetForm = () => {
    setUserForm({
      email: '',
      username: '',
      full_name: '',
      role: 'farmer',
      phone_number: '',
      organization: '',
      country: '',
      bio: '',
      language: 'fr',
      is_active: true,
      is_verified: false
    })
    setSelectedUser(null)
    setIsEditing(false)
  }

  // Function removed as it was unused

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrateur'
      case 'analyst': return 'Analyste'
      case 'expert': return 'Expert'
      case 'farmer': return 'Agriculteur'
      default: return role
    }
  }

  // View user activity history
  const viewUserActivity = (user: User) => {
    setSelectedUser(user)
    
    // Mock activity data
    const mockActivities: UserActivity[] = [
      {
        id: '1',
        user_id: user.id,
        action: 'login',
        description: 'Connexion réussie depuis IP 192.168.1.100',
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/98.0.4758.102',
        timestamp: '2023-10-15T08:30:00Z'
      },
      {
        id: '2',
        user_id: user.id,
        action: 'profile_update',
        description: 'Mise à jour du profil utilisateur',
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/98.0.4758.102',
        timestamp: '2023-10-14T14:22:00Z'
      },
      {
        id: '3',
        user_id: user.id,
        action: 'data_export',
        description: 'Exportation des données agricoles (CSV)',
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/98.0.4758.102',
        timestamp: '2023-10-12T09:15:00Z'
      },
      {
        id: '4',
        user_id: user.id,
        action: 'login',
        description: 'Connexion réussie depuis IP 192.168.1.100',
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/98.0.4758.102',
        timestamp: '2023-10-10T07:45:00Z'
      },
      {
        id: '5',
        user_id: user.id,
        action: 'file_upload',
        description: 'Téléchargement du fichier rapport_agricole.xlsx',
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/98.0.4758.102',
        timestamp: '2023-10-08T16:30:00Z'
      }
    ]
    
    setSelectedUserActivities(mockActivities)
    setShowActivityModal(true)
  }

  // Format activity timestamp
  const formatActivityTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Get activity icon based on action type
  const getActivityIcon = (action: string) => {
    switch (action) {
      case 'login':
        return '🔒'
      case 'profile_update':
        return '👤'
      case 'data_export':
        return '📤'
      case 'file_upload':
        return '📥'
      case 'workflow_run':
        return '🔄'
      default:
        return '📋'
    }
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Administration des Utilisateurs</h1>
                <p className="text-gray-600 mt-1">
                  Gérez les comptes utilisateurs et leurs permissions
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setShowStatsModal(true)}>
                  <ChartBarIcon className="w-5 h-5 mr-2" />
                  Statistiques
                </Button>
                <Button variant="default" onClick={() => {
                  resetForm()
                  setShowUserModal(true)
                }}>
                  <UserPlusIcon className="w-5 h-5 mr-2" />
                  Nouvel Utilisateur
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <UsersIcon className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Utilisateurs</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.total_users}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Utilisateurs Actifs</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.active_users}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <ShieldCheckIcon className="w-8 h-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Comptes Vérifiés</p>
                    <p className="text-2xl font-semibold text-gray-900">{stats.verified_users}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <CalendarDaysIcon className="w-8 h-8 text-yellow-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Nouvelles Inscriptions</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {stats.recent_registrations.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                          <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                              type="text"
                              placeholder="Rechercher par nom, email ou nom d'utilisateur..."
                              value={searchQuery}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Select
                            value={roleFilter}
                            onValueChange={(value) => setRoleFilter(value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Tous les rôles" />
                            </SelectTrigger>
                            <SelectContent>
                              {[
                                { value: 'all', label: 'Tous les rôles' },
                                { value: 'admin', label: 'Administrateur' },
                                { value: 'analyst', label: 'Analyste' },
                                { value: 'expert', label: 'Expert' },
                                { value: 'farmer', label: 'Agriculteur' }
                              ].map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          
                          <Select
                            value={statusFilter}
                            onValueChange={(value) => setStatusFilter(value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Tous les statuts" />
                            </SelectTrigger>
                            <SelectContent>
                              {[
                                { value: 'all', label: 'Tous les statuts' },
                                { value: 'active', label: 'Actif' },
                                { value: 'inactive', label: 'Inactif' },
                                { value: 'verified', label: 'Vérifié' },
                                { value: 'unverified', label: 'Non vérifié' }
                              ].map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          
                          <Select
                            value={sortBy}
                            onValueChange={(value) => setSortBy(value as any)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Trier par" />
                            </SelectTrigger>
                            <SelectContent>
                              {[
                                { value: 'name', label: 'Nom' },
                                { value: 'activity', label: 'Activité' },
                                { value: 'login', label: 'Dernière connexion' }
                              ].map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          
                          <button 
                            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                            className="px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                          >
                            {sortOrder === 'asc' ? '↑' : '↓'}
                          </button>
                        </div>
                      </div>
            
                      {/* Users Table */}
                      {loading ? (
                        <div className="flex justify-center py-12">
                          <Loader />
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Utilisateur
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Rôle
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Statut
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Activité
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Dates
                                </th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Actions
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {/* Mock data for demonstration */}
                              <tr>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10">
                                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                        <span className="text-blue-800 font-medium">JD</span>
                                      </div>
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">Jean Dupont</div>
                                      <div className="text-sm text-gray-500">jean.dupont@example.com</div>
                                      <div className="text-sm text-gray-500">@jeandupont</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                    Agriculteur
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex flex-col space-y-1">
                                    <div className="flex items-center text-green-700">
                                      <CheckCircleIcon className="w-4 h-4 mr-1" />
                                      <span className="text-sm">Actif</span>
                                    </div>
                                    <div className="flex items-center text-blue-700">
                                      <ShieldCheckIcon className="w-4 h-4 mr-1" />
                                      <span className="text-sm">Vérifié</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="h-2 w-16 bg-gray-200 rounded-full overflow-hidden">
                                      <div className="h-full bg-green-500" style={{ width: '75%' }}></div>
                                    </div>
                                    <span className="ml-2 text-sm text-gray-600">75%</span>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">Dernière activité: Aujourd'hui</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <div>Inscrit: 12/05/2023</div>
                                  <div>Dernière connexion: 15/10/2023</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <div className="flex justify-end space-x-2">
                                    <Button 
                                      variant="secondary" 
                                      className="text-sm px-3 py-1"
                                      onClick={() => {
                                        // Mock user for activity view
                                        const mockUser: User = {
                                          id: '1',
                                          email: 'jean.dupont@example.com',
                                          username: 'jeandupont',
                                          full_name: 'Jean Dupont',
                                          role: 'farmer',
                                          is_active: true,
                                          is_verified: true,
                                          phone_number: '+228 98 76 54 32',
                                          organization: 'Ferme du Nord',
                                          country: 'Togo',
                                          language: 'fr',
                                          created_at: '2023-05-12T00:00:00Z',
                                          updated_at: '2023-10-15T00:00:00Z',
                                          last_login: '2023-10-15T08:30:00Z',
                                          last_activity: '2023-10-15T08:30:00Z',
                                          activity_score: 75
                                        }
                                        viewUserActivity(mockUser)
                                      }}
                                    >
                                      Activité
                                    </Button>
                                    <Button 
                                      variant="secondary" 
                                      className="text-sm px-3 py-1"
                                    >
                                      Modifier
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                              
                              <tr>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10">
                                      <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                        <span className="text-purple-800 font-medium">MA</span>
                                      </div>
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">Marie Aubert</div>
                                      <div className="text-sm text-gray-500">marie.aubert@example.com</div>
                                      <div className="text-sm text-gray-500">@marieaubert</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                    Expert
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex flex-col space-y-1">
                                    <div className="flex items-center text-green-700">
                                      <CheckCircleIcon className="w-4 h-4 mr-1" />
                                      <span className="text-sm">Actif</span>
                                    </div>
                                    <div className="flex items-center text-blue-700">
                                      <ShieldCheckIcon className="w-4 h-4 mr-1" />
                                      <span className="text-sm">Vérifié</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="h-2 w-16 bg-gray-200 rounded-full overflow-hidden">
                                      <div className="h-full bg-yellow-500" style={{ width: '45%' }}></div>
                                    </div>
                                    <span className="ml-2 text-sm text-gray-600">45%</span>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">Dernière activité: Hier</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <div>Inscrit: 22/03/2023</div>
                                  <div>Dernière connexion: 14/10/2023</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <div className="flex justify-end space-x-2">
                                    <Button 
                                      variant="secondary" 
                                      className="text-sm px-3 py-1"
                                      onClick={() => {
                                        // Mock user for activity view
                                        const mockUser: User = {
                                          id: '2',
                                          email: 'marie.aubert@example.com',
                                          username: 'marieaubert',
                                          full_name: 'Marie Aubert',
                                          role: 'expert',
                                          is_active: true,
                                          is_verified: true,
                                          phone_number: '+228 91 23 45 67',
                                          organization: 'Centre de Recherche Agricole',
                                          country: 'Togo',
                                          language: 'fr',
                                          created_at: '2023-03-22T00:00:00Z',
                                          updated_at: '2023-10-14T00:00:00Z',
                                          last_login: '2023-10-14T14:22:00Z',
                                          last_activity: '2023-10-14T14:22:00Z',
                                          activity_score: 45
                                        }
                                        viewUserActivity(mockUser)
                                      }}
                                    >
                                      Activité
                                    </Button>
                                    <Button 
                                      variant="secondary" 
                                      className="text-sm px-3 py-1"
                                    >
                                      Modifier
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          
                          {/* Pagination */}
                          {totalPages > 1 && (
                            <div className="px-6 py-4 border-t flex justify-between items-center">
                              <Button
                                variant="secondary"
                                disabled={page <= 1}
                                onClick={() => setPage(page - 1)}
                              >
                                Précédent
                              </Button>
                              <span className="text-sm text-gray-700">
                                Page {page} sur {totalPages}
                              </span>
                              <Button
                                variant="secondary"
                                disabled={page >= totalPages}
                                onClick={() => setPage(page + 1)}
                              >
                                Suivant
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
            
                    {/* User Modal */}
                    <Modal
                      open={showUserModal} // Changed from isOpen to open
                      onClose={() => setShowUserModal(false)}
                      title={isEditing ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
                      // size="lg" // Removed size prop as Modal doesn't support it
                    >
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input
                            type="email"
                            value={userForm.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, email: e.target.value })}
                            required
                          />
                          <Input
                            value={userForm.username}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, username: e.target.value })}
                            required
                          />
                        </div>
                        
                        <Input
                          value={userForm.full_name}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, full_name: e.target.value })}
                          required
                        />
            
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Select
                            value={userForm.role}
                            onValueChange={(value) => setUserForm({ ...userForm, role: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select Role" />
                            </SelectTrigger>
                            <SelectContent>
                              {[ // Added options prop to satisfy SelectProps requirement
                                { value: 'farmer', label: 'Agriculteur' },
                                { value: 'expert', label: 'Expert' },
                                { value: 'analyst', label: 'Analyste' },
                                { value: 'admin', label: 'Administrateur' }
                              ].map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          
                          <Select
                            value={userForm.language}
                            onValueChange={(value) => setUserForm({ ...userForm, language: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select Language" />
                            </SelectTrigger>
                            <SelectContent>
                              {[ // Added options prop to satisfy SelectProps requirement
                                { value: 'fr', label: 'Français' },
                                { value: 'en', label: 'English' },
                                { value: 'pt', label: 'Português' }
                              ].map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
            
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input
                            value={userForm.phone_number}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, phone_number: e.target.value })}
                          />
                          <Input
                            value={userForm.organization}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, organization: e.target.value })}
                          />
                        </div>
            
                        <Input
                          value={userForm.country}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, country: e.target.value })}
                        />
            
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Biographie
                          </label>
                          <textarea
                            value={userForm.bio}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setUserForm({ ...userForm, bio: e.target.value })}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="Biographie de l'utilisateur..."
                          />
                        </div>
            
                        <div className="space-y-3">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={userForm.is_active}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, is_active: e.target.checked })}
                              className="mr-2"
                            />
                            Compte actif
                          </label>
                          
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={userForm.is_verified}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, is_verified: e.target.checked })}
                              className="mr-2"
                            />
                            Email vérifié
                          </label>
                        </div>
                        
                        <div className="flex justify-end space-x-3 pt-4">
                          <Button variant="secondary" onClick={() => setShowUserModal(false)}>
                            Annuler
                          </Button>
                          <Button 
                            onClick={isEditing ? updateUser : createUser}
                            disabled={!userForm.email || !userForm.username || !userForm.full_name}
                          >
                            {isEditing ? 'Mettre à jour' : 'Créer'}
                          </Button>
                        </div>
                      </div>
                    </Modal>
        {/* Stats Modal */}
        <Modal
          open={showStatsModal} // Changed from isOpen to open
          onClose={() => setShowStatsModal(false)}
          title="Statistiques détaillées"
          // size="lg" // Removed size prop as Modal doesn't support it
        >
          {stats && (
            <div className="space-y-6">
              {/* Role Distribution */}
              <div>
                <h3 className="text-lg font-medium mb-4">Répartition par rôle</h3>
                <div className="space-y-2">
                  {Object.entries(stats.users_by_role).map(([role, count]) => (
                    <div key={role} className="flex justify-between items-center">
                      <span className="capitalize">{getRoleLabel(role)}</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Country Distribution */}
              <div>
                <h3 className="text-lg font-medium mb-4">Répartition par pays</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {Object.entries(stats.users_by_country)
                    .sort(([,a], [,b]) => b - a)
                    .slice(0, 10)
                    .map(([country, count]) => (
                      <div key={country} className="flex justify-between items-center">
                        <span>{country || 'Non spécifié'}</span>
                        <span className="font-medium">{count}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Recent Registrations */}
              <div>
                <h3 className="text-lg font-medium mb-4">Inscriptions récentes</h3>
                <div className="space-y-3">
                  {stats.recent_registrations.slice(0, 5).map(user => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{user.full_name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(user.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Activity Modal */}
        <Modal
          open={showActivityModal}
          onClose={() => setShowActivityModal(false)}
          title={`Activité de ${selectedUser?.full_name || 'Utilisateur'}`}
        >
          <div className="space-y-4">
            {selectedUser && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-800 font-medium text-lg">
                      {selectedUser.full_name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{selectedUser.full_name}</h3>
                    <p className="text-sm text-gray-500">{selectedUser.email}</p>
                    <div className="flex items-center mt-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {getRoleLabel(selectedUser.role)}
                      </span>
                      <span className="ml-2 text-xs text-gray-500">
                        Score d'activité: {selectedUser.activity_score}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-medium mb-3 flex items-center">
                <ActivityIcon className="w-5 h-5 mr-2 text-blue-500" />
                Historique des activités
              </h3>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {selectedUserActivities.length > 0 ? (
                  selectedUserActivities.map(activity => (
                    <div key={activity.id} className="border-l-4 border-blue-500 pl-4 py-2 bg-white rounded-r">
                      <div className="flex justify-between">
                        <div className="flex items-center">
                          <span className="text-lg mr-2">{getActivityIcon(activity.action)}</span>
                          <span className="font-medium">{activity.description}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {formatActivityTime(activity.timestamp)}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        IP: {activity.ip_address} | {activity.user_agent}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Aucune activité enregistrée pour cet utilisateur
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button variant="secondary" onClick={() => setShowActivityModal(false)}>
                Fermer
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}