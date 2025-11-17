interface UserStats {
  total: number;
  active: number;
  verified: number;
}

interface UserStatsBarProps {
  stats: UserStats;
}

export function UserStatsBar({ stats }: UserStatsBarProps) {
  const activePercentage = stats.total > 0 ? (stats.active / stats.total) * 100 : 0;
  const verifiedPercentage = stats.total > 0 ? (stats.verified / stats.total) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Statistiques des Utilisateurs</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-500">Total</div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-gray-600 h-2.5 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">{stats.active}</div>
          <div className="text-sm text-gray-500">Actifs ({Math.round(activePercentage)}%)</div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${activePercentage}%` }}></div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.verified}</div>
          <div className="text-sm text-gray-500">Vérifiés ({Math.round(verifiedPercentage)}%)</div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${verifiedPercentage}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}