import KPICard from './KPICard';
import StatusPieChart from './StatusPieChart';
import TeamBarChart from './TeamBarChart';
import OwnerBarChart from './OwnerBarChart';
import OverdueAlert from './OverdueAlert';
import useStore from '../store/useStore';

function Dashboard() {
  const { dashboard, dashboardLoading } = useStore();

  if (dashboardLoading) {
    return (
      <div className="space-y-6">
        {/* Loading skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-32 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-80 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
        <p className="text-yellow-800">Unable to load dashboard data</p>
      </div>
    );
  }

  const { stats, status_distribution, tasks_by_team, tasks_by_owner } = dashboard;

  return (
    <div className="space-y-6">
      {/* Overdue Alert */}
      <OverdueAlert count={stats.overdue} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Tasks"
          value={stats.total_tasks}
          type="total"
        />
        <KPICard
          title="Completed"
          value={stats.completed}
          type="completed"
          subtitle={stats.total_tasks > 0 
            ? `${Math.round((stats.completed / stats.total_tasks) * 100)}% done` 
            : null
          }
        />
        <KPICard
          title="In Progress"
          value={stats.in_progress}
          type="inProgress"
        />
        <KPICard
          title="Not Started"
          value={stats.not_started}
          type="notStarted"
        />
        <KPICard
          title="Overdue"
          value={stats.overdue}
          type="overdue"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StatusPieChart data={status_distribution} />
        <TeamBarChart data={tasks_by_team} />
        <OwnerBarChart data={tasks_by_owner} />
      </div>
    </div>
  );
}

export default Dashboard;