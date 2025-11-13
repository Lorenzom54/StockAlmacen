import type { DashboardStats } from '../types';

interface DashboardProps {
  stats: DashboardStats;
}

export function Dashboard({ stats }: DashboardProps) {
  return (
    <div className="mb-6">
      <p className="text-gray-600">
        Total de productos: <span className="font-semibold text-gray-900">{stats.totalProducts}</span>
      </p>
    </div>
  );
}
