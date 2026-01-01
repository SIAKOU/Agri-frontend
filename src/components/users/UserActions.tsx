import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import type { User } from '@/types/user';
import { 
  Edit, 
  Trash2, 
  UserCheck, 
  ShieldAlert,
  ShieldCheck,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface UserActionsProps {
  user: User;
  onUserUpdate: (updatedUser: User) => void;
  onUserDelete: (userId: string) => void;
}

export function UserActions({ user, onUserUpdate, onUserDelete }: UserActionsProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  
  // Edit form state
  const [editForm, setEditForm] = useState({
    full_name: user.name || '',
    email: user.email,
    phone_number: user.phone_number || '',
    organization: user.organization || '',
    country: user.country || '',
    role: user.role
  });
  
  // Role form state
  const [roleForm, setRoleForm] = useState(user.role);
  
  // Status form state
  const [statusForm, setStatusForm] = useState({
    is_active: user.is_active,
    is_verified: user.is_verified
  });

  const handleEditUser = async () => {
    try {
      // In a real implementation, this would call an API endpoint
      // const response = await api.put(`/users/${user.id}`, editForm);
      // onUserUpdate(response.data);
      
      // For demo purposes, we'll just simulate the update
      const updatedUser = {
        ...user,
        name: editForm.full_name,
        email: editForm.email,
        phone_number: editForm.phone_number,
        organization: editForm.organization,
        country: editForm.country,
        role: editForm.role
      };
      
      onUserUpdate(updatedUser);
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };

  const handleDeleteUser = async () => {
    try {
      // In a real implementation, this would call an API endpoint
      // await api.delete(`/users/${user.id}`);
      onUserDelete(user.id);
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const handleUpdateRole = async () => {
    try {
      // In a real implementation, this would call an API endpoint
      // const response = await api.put(`/users/${user.id}/role`, { role: roleForm });
      // onUserUpdate(response.data);
      
      // For demo purposes, we'll just simulate the update
      const updatedUser = {
        ...user,
        role: roleForm
      };
      
      onUserUpdate(updatedUser);
      setIsRoleModalOpen(false);
    } catch (error) {
      console.error('Failed to update user role:', error);
    }
  };

  const handleUpdateStatus = async () => {
    try {
      // In a real implementation, this would call an API endpoint
      // const response = await api.put(`/users/${user.id}/status`, statusForm);
      // onUserUpdate(response.data);
      
      // For demo purposes, we'll just simulate the update
      const updatedUser = {
        ...user,
        is_active: statusForm.is_active,
        is_verified: statusForm.is_verified
      };
      
      onUserUpdate(updatedUser);
      setIsStatusModalOpen(false);
    } catch (error) {
      console.error('Failed to update user status:', error);
    }
  };

  return (
    <div className="flex space-x-2">
      <Button 
        variant="outline" 
        onClick={() => setIsEditModalOpen(true)}
        title="Edit user"
        className="p-2"
      >
        <Edit className="w-4 h-4" />
      </Button>
      
      <Button 
        variant="outline" 
        onClick={() => setIsRoleModalOpen(true)}
        title="Change role"
        className="p-2"
      >
        <ShieldCheck className="w-4 h-4" />
      </Button>
      
      <Button 
        variant="outline" 
        onClick={() => setIsStatusModalOpen(true)}
        title="Change status"
        className="p-2"
      >
        <UserCheck className="w-4 h-4" />
      </Button>
      
      <Button 
        variant="outline" 
        onClick={() => setIsDeleteModalOpen(true)}
        title="Delete user"
        className="p-2"
      >
        <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
      </Button>

      {/* Edit User Modal */}
      <Modal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit User"
      >
        <div className="space-y-4">
          <Input
            value={editForm.full_name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm({ ...editForm, full_name: e.target.value })}
          />
          
          <Input
            type="email"
            value={editForm.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm({ ...editForm, email: e.target.value })}
          />
          
          <Input
            value={editForm.phone_number}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm({ ...editForm, phone_number: e.target.value })}
          />
          
          <Input
            value={editForm.organization}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm({ ...editForm, organization: e.target.value })}
          />
          
          <Input
            value={editForm.country}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditForm({ ...editForm, country: e.target.value })}
          />
          
          <Select
            value={editForm.role}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEditForm({ ...editForm, role: e.target.value as any })}
            options={[
              { value: 'admin', label: 'Administrator' },
              { value: 'analyst', label: 'Analyst' },
              { value: 'viewer', label: 'Viewer' }
            ]}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditUser}>
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>

      {/* Change Role Modal */}
      <Modal
        open={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        title="Change User Role"
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              Current role: <span className="font-medium">{user.role}</span>
            </p>
          </div>
          
          <Select
            value={roleForm}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRoleForm(e.target.value as any)}
            options={[
              { value: 'admin', label: 'Administrator' },
              { value: 'analyst', label: 'Analyst' },
              { value: 'viewer', label: 'Viewer' }
            ]}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsRoleModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateRole}>
              Update Role
            </Button>
          </div>
        </div>
      </Modal>

      {/* Change Status Modal */}
      <Modal
        open={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        title="Change User Status"
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-neutral-400">Account Status</span>
              {statusForm.is_active ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={statusForm.is_active}
                onChange={(e) => setStatusForm({ ...statusForm, is_active: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-900 dark:text-white">Active</span>
            </label>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-neutral-400">Email Verification</span>
              {statusForm.is_verified ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={statusForm.is_verified}
                onChange={(e) => setStatusForm({ ...statusForm, is_verified: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-900 dark:text-white">Verified</span>
            </label>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsStatusModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus}>
              Update Status
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete User Confirmation Modal */}
      <Modal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete User"
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="flex items-center">
              <ShieldAlert className="w-5 h-5 text-red-500 mr-2" />
              <h3 className="font-medium text-red-800 dark:text-red-200">Warning</h3>
            </div>
            <p className="mt-2 text-sm text-red-700 dark:text-red-300">
              This action cannot be undone. This will permanently delete the user account and remove all associated data.
            </p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              User: <span className="font-medium">{user.name || user.username}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              Email: <span className="font-medium">{user.email}</span>
            </p>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={handleDeleteUser}
              className="bg-red-600 hover:bg-red-700 text-white border-red-600"
            >
              Delete User
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}