interface UserStatusBadgeProps {
  isActive: boolean;
  isVerified: boolean;
}

export function UserStatusBadge({ isActive, isVerified }: UserStatusBadgeProps) {
  return (
    <div className="flex flex-col space-y-1">
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isActive 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {isActive ? 'Actif' : 'Inactif'}
      </span>
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isVerified 
          ? 'bg-blue-100 text-blue-800' 
          : 'bg-yellow-100 text-yellow-800'
      }`}>
        {isVerified ? 'Vérifié' : 'Non vérifié'}
      </span>
    </div>
  );
}