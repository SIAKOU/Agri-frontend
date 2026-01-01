import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/select';
import { 
  Users, 
  Download, 
  Trash2, 
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';

interface UserBulkActionsProps {
  selectedUsers: string[];
  onBulkAction: (action: string, data?: any) => void;
  onClearSelection: () => void;
}

export function UserBulkActions({ selectedUsers, onBulkAction, onClearSelection }: UserBulkActionsProps) {
  const [isBulkRoleModalOpen, setIsBulkRoleModalOpen] = useState(false);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [bulkRole, setBulkRole] = useState('viewer');

  const handleBulkRoleChange = () => {
    onBulkAction('changeRole', { role: bulkRole });
    setIsBulkRoleModalOpen(false);
  };

  const handleBulkDelete = () => {
    onBulkAction('delete');
    setIsBulkDeleteModalOpen(false);
    onClearSelection();
  };

  if (selectedUsers.length === 0) return null;

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-sm p-4 mb-6 border border-gray-200 dark:border-neutral-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center">
          <Users className="w-5 h-5 text-gray-500 dark:text-neutral-400 mr-2" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {selectedUsers.length} user{selectedUsers.length > 1 ? 's' : ''} selected
          </span>
          <button 
            onClick={onClearSelection}
            className="ml-3 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
          >
            Clear selection
          </button>
        </div>

        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            onClick={() => onBulkAction('export')}
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => setIsBulkRoleModalOpen(true)}
          >
            <ShieldCheck className="w-4 h-4 mr-2" />
            Change Role
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => setIsBulkDeleteModalOpen(true)}
            className="text-red-600 dark:text-red-400 border-red-600 dark:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Bulk Role Change Modal */}
      <Modal
        open={isBulkRoleModalOpen}
        onClose={() => setIsBulkRoleModalOpen(false)}
        title="Change Role for Selected Users"
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              Changing role for {selectedUsers.length} selected user{selectedUsers.length > 1 ? 's' : ''}
            </p>
          </div>
          
          <Select
            value={bulkRole}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBulkRole(e.target.value)}
            options={[
              { value: 'admin', label: 'Administrator' },
              { value: 'analyst', label: 'Analyst' },
              { value: 'viewer', label: 'Viewer' }
            ]}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsBulkRoleModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkRoleChange}>
              Update Roles
            </Button>
          </div>
        </div>
      </Modal>

      {/* Bulk Delete Confirmation Modal */}
      <Modal
        open={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        title="Delete Selected Users"
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="flex items-center">
              <ShieldAlert className="w-5 h-5 text-red-500 mr-2" />
              <h3 className="font-medium text-red-800 dark:text-red-200">Warning</h3>
            </div>
            <p className="mt-2 text-sm text-red-700 dark:text-red-300">
              This action cannot be undone. This will permanently delete {selectedUsers.length} user account{selectedUsers.length > 1 ? 's' : ''} and remove all associated data.
            </p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-neutral-400">
              Are you sure you want to delete {selectedUsers.length} selected user{selectedUsers.length > 1 ? 's' : ''}?
            </p>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsBulkDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={handleBulkDelete}
              className="bg-red-600 hover:bg-red-700 text-white border-red-600"
            >
              Delete Users
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}