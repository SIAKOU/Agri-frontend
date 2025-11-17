import { Select } from '@/components/ui/Select';

interface UserFilterProps {
  roleFilter: string;
  statusFilter: string;
  onRoleFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
}

export function UserFilter({ 
  roleFilter, 
  statusFilter, 
  onRoleFilterChange, 
  onStatusFilterChange 
}: UserFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <Select
        value={roleFilter}
        onChange={(e) => onRoleFilterChange(e.target.value)}
        options={[ 
          { value: 'all', label: 'Tous les rôles' },
          { value: 'admin', label: 'Administrateur' },
          { value: 'analyst', label: 'Analyste' },
          { value: 'expert', label: 'Expert' },
          { value: 'farmer', label: 'Agriculteur' }
        ]}
        className="w-full sm:w-auto"
      />
      <Select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        options={[ 
          { value: 'all', label: 'Tous les statuts' },
          { value: 'active', label: 'Actif' },
          { value: 'inactive', label: 'Inactif' },
          { value: 'verified', label: 'Vérifié' },
          { value: 'unverified', label: 'Non vérifié' }
        ]}
        className="w-full sm:w-auto"
      />
    </div>
  );
}