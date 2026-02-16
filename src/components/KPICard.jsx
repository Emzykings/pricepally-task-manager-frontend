import { 
  FiCheckCircle, 
  FiClock, 
  FiAlertTriangle, 
  FiList,
  FiPauseCircle 
} from 'react-icons/fi';

const iconMap = {
  total: FiList,
  completed: FiCheckCircle,
  inProgress: FiClock,
  notStarted: FiPauseCircle,
  overdue: FiAlertTriangle,
};

const colorMap = {
  total: {
    bg: 'bg-slate-50',
    icon: 'bg-slate-100 text-slate-600',
    text: 'text-slate-800',
  },
  completed: {
    bg: 'bg-green-50',
    icon: 'bg-green-100 text-green-600',
    text: 'text-green-600',
  },
  inProgress: {
    bg: 'bg-yellow-50',
    icon: 'bg-yellow-100 text-yellow-600',
    text: 'text-yellow-600',
  },
  notStarted: {
    bg: 'bg-blue-50',
    icon: 'bg-blue-100 text-blue-600',
    text: 'text-blue-600',
  },
  overdue: {
    bg: 'bg-red-50',
    icon: 'bg-red-100 text-red-600',
    text: 'text-red-600',
  },
};

function KPICard({ title, value, type = 'total', subtitle = null }) {
  const Icon = iconMap[type] || FiList;
  const colors = colorMap[type] || colorMap.total;

  return (
    <div className={`${colors.bg} rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className={`text-3xl font-bold ${colors.text}`}>{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`${colors.icon} p-3 rounded-full`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

export default KPICard;