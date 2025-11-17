import { List as ListIcon, Grid as GridIcon } from 'lucide-react';

export type ViewMode = 'table' | 'card';

interface UserViewModeToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function UserViewModeToggle({ viewMode, onViewModeChange }: UserViewModeToggleProps) {
  return (
    <div className="flex bg-gray-100 p-1 rounded-lg w-fit">
      <button
        onClick={() => onViewModeChange('table')}
        className={`p-2 rounded-md transition-colors ${
          viewMode === 'table' 
            ? 'bg-white text-gray-900 shadow-sm' 
            : 'text-gray-600 hover:text-gray-900'
        }`}
        aria-pressed={viewMode === 'table'}
      >
        <ListIcon className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => onViewModeChange('card')}
        className={`p-2 rounded-md transition-colors ${
          viewMode === 'card' 
            ? 'bg-white text-gray-900 shadow-sm' 
            : 'text-gray-600 hover:text-gray-900'
        }`}
        aria-pressed={viewMode === 'card'}
      >
        <GridIcon className="w-5 h-5" />
      </button>
    </div>
  );
}