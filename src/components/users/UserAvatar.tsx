interface UserAvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function UserAvatar({ name, src, size = 'md' }: UserAvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg'
  };
  
  return (
    <div className={`rounded-full bg-gray-200 flex items-center justify-center ${sizeClasses[size]}`}>
      {src ? (
        <img src={src} alt={name} className="rounded-full w-full h-full object-cover" />
      ) : (
        <span className="font-medium text-gray-600">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}