import type { User } from '@/types/user';
import { UserAvatar } from './UserAvatar';
import { UserRoleBadge } from './UserRoleBadge';
import { UserStatusBadge } from './UserStatusBadge';
import { 
  User as UserIcon,
  Phone,
  Building,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';

interface UserDetailProps {
  user: User;
}

export function UserDetail({ user }: UserDetailProps) {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm p-6">
      <div className="flex flex-col items-center mb-6">
        <UserAvatar 
          name={user.name ?? user.username} 
          src={user.avatar_url || undefined} 
          size="lg" 
        />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
          {user.name ?? user.username}
        </h2>
        <p className="text-gray-600 dark:text-neutral-400">
          {user.email}
        </p>
        <div className="mt-3 flex space-x-2">
          <UserRoleBadge role={user.role} />
          <UserStatusBadge isActive={user.is_active} isVerified={user.is_verified} />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center text-gray-600 dark:text-neutral-400">
          <UserIcon className="w-5 h-5 mr-3" />
          <span className="font-medium">Username:</span>
          <span className="ml-2">{user.username}</span>
        </div>

        {user.phone_number && (
          <div className="flex items-center text-gray-600 dark:text-neutral-400">
            <Phone className="w-5 h-5 mr-3" />
            <span className="font-medium">Phone:</span>
            <span className="ml-2">{user.phone_number}</span>
          </div>
        )}

        {user.organization && (
          <div className="flex items-center text-gray-600 dark:text-neutral-400">
            <Building className="w-5 h-5 mr-3" />
            <span className="font-medium">Organization:</span>
            <span className="ml-2">{user.organization}</span>
          </div>
        )}

        {user.country && (
          <div className="flex items-center text-gray-600 dark:text-neutral-400">
            <MapPin className="w-5 h-5 mr-3" />
            <span className="font-medium">Country:</span>
            <span className="ml-2">{user.country}</span>
          </div>
        )}

        <div className="flex items-center text-gray-600 dark:text-neutral-400">
          <Calendar className="w-5 h-5 mr-3" />
          <span className="font-medium">Joined:</span>
          <span className="ml-2">
            {new Date(user.created_at).toLocaleDateString()}
          </span>
        </div>

        {user.last_login && (
          <div className="flex items-center text-gray-600 dark:text-neutral-400">
            <Clock className="w-5 h-5 mr-3" />
            <span className="font-medium">Last Login:</span>
            <span className="ml-2">
              {new Date(user.last_login).toLocaleString()}
            </span>
          </div>
        )}

        <div className="flex items-center text-gray-600 dark:text-neutral-400">
          {user.is_verified ? (
            <ShieldCheck className="w-5 h-5 mr-3 text-green-500" />
          ) : (
            <ShieldAlert className="w-5 h-5 mr-3 text-yellow-500" />
          )}
          <span className="font-medium">Email Status:</span>
          <span className={`ml-2 ${user.is_verified ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
            {user.is_verified ? 'Verified' : 'Not Verified'}
          </span>
        </div>

        <div className="flex items-center text-gray-600 dark:text-neutral-400">
          {user.is_active ? (
            <ShieldCheck className="w-5 h-5 mr-3 text-green-500" />
          ) : (
            <ShieldAlert className="w-5 h-5 mr-3 text-red-500" />
          )}
          <span className="font-medium">Account Status:</span>
          <span className={`ml-2 ${user.is_active ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {user.is_active ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}