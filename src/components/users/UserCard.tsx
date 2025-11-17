import type { User } from '@/types/user';
import { UserAvatar } from './UserAvatar';
import { UserRoleBadge } from './UserRoleBadge';
import { UserStatusBadge } from './UserStatusBadge';

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export function UserCard({ user, onClick }: UserCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow duration-200 cursor-pointer"
    >
      <div className="flex items-center space-x-4">
        <UserAvatar name={user.name ?? user.username} src={user.avatar_url} size="lg" />
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900 truncate">{user.name ?? user.username}</h3>
          <p className="text-sm text-gray-500 truncate">{user.email}</p>
          
          <div className="mt-2 flex items-center space-x-2">
            <UserRoleBadge role={user.role} />
            <UserStatusBadge isActive={user.is_active} isVerified={user.is_verified} />
          </div>
        </div>
      </div>
    </div>
  );
}