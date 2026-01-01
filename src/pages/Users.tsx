import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { UserSearch } from '@/components/users/UserSearch'
import { UserFilter } from '@/components/users/UserFilter'
import { UserTable } from '@/components/users/UserTable'
import { UserPagination } from '@/components/users/UserPagination'
import { UserStatsBar } from '@/components/users/UserStatsBar'
import { UserViewModeToggle } from '@/components/users/UserViewModeToggle'
import { UserInvite } from '@/components/users/UserInvite'
import { UserBulkActions } from '@/components/users/UserBulkActions'
import type { ViewMode } from '@/components/users/UserViewModeToggle'
import type { User } from '@/types/user'
import { UserCard } from '@/components/users/UserCard'

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewMode, setViewMode] = useState<ViewMode>('table')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    loadUsers()
  }, [query, roleFilter, statusFilter, page])

  const loadUsers = async () => {
    try {
      // Mock data for now
      const mockUsers: User[] = [
        {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          name: 'Admin User',
          role: 'admin',
          is_active: true,
          is_verified: true,
          language: 'fr',
          region: 'Maritime',
          prefecture: 'Golfe',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          last_login: new Date().toISOString()
        },
        {
          id: '2',
          username: 'user1',
          email: 'user1@example.com',
          name: 'John Doe',
          role: 'analyst',
          is_active: true,
          is_verified: true,
          language: 'fr',
          region: 'Plateaux',
          prefecture: 'Haho',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          last_login: new Date().toISOString()
        }
      ]
      setUsers(mockUsers)
      setTotal(mockUsers.length)
    } catch (error) {
      console.error('Error loading users:', error)
      setUsers([]) // Ensure users is always an array
    } finally {

    }
  }

  return (
    <AppLayout>
      <div className="container-app py-8">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Utilisateurs</h1>
            <UserSearch value={query} onChange={setQuery} />
          </div>
          <UserStatsBar stats={{ total, active: (users || []).filter(u => u.is_active).length, verified: (users || []).filter(u => u.is_verified).length }} />
          
          <UserBulkActions 
            selectedUsers={selectedUsers}
            onBulkAction={(action, data) => {
              console.log('Bulk action:', action, data);
              // Handle bulk actions
            }}
            onClearSelection={() => setSelectedUsers([])}
          />
          
          <div className="flex justify-between items-center mb-4">
            <UserSearch value={query} onChange={setQuery} />
            <div className="flex items-center space-x-4">
              <UserFilter 
                roleFilter={roleFilter}
                statusFilter={statusFilter}
                onRoleFilterChange={setRoleFilter}
                onStatusFilterChange={setStatusFilter}
              />
              <UserInvite 
                onInvite={(userData) => {
                  console.log('Invite user:', userData);
                  // Handle user invitation
                }}
              />
              <UserViewModeToggle viewMode={viewMode} onViewModeChange={setViewMode} />
            </div>
          </div>
          
          {viewMode === 'table' ? (
            <UserTable 
              users={users || []} 
              selectedUsers={selectedUsers}
              onUserSelect={(userId) => {
                if (selectedUsers.includes(userId)) {
                  setSelectedUsers(selectedUsers.filter(id => id !== userId));
                } else {
                  setSelectedUsers([...selectedUsers, userId]);
                }
              }}
              onUserClick={(user) => console.log('Clicked:', user)} 
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(users || []).map(user => (
                <UserCard key={user.id} user={user} onClick={() => console.log('Clicked:', user)} />
              ))}
            </div>
          )}
          
          <UserPagination 
            currentPage={page}
            totalPages={Math.ceil(total / 20)}
            onPageChange={setPage}
          />
          <div className="mt-4 text-sm text-neutral-500">Total: {total}</div>
        </div>
      </div>
    </AppLayout>
  )
}


