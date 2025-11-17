interface UserRoleBadgeProps {
  role: string;
}

export function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: 'Administrateur',
    analyst: 'Analyste',
    expert: 'Expert',
    farmer: 'Agriculteur'
  };
  return labels[role] || role;
}

export function UserRoleBadge({ role }: UserRoleBadgeProps) {
  const colors = {
    admin: 'bg-purple-100 text-purple-800 border-purple-200',
    analyst: 'bg-green-100 text-green-800 border-green-200',
    expert: 'bg-blue-100 text-blue-800 border-blue-200',
    farmer: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };

  const colorClass = colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {getRoleLabel(role)}
    </span>
  );
}