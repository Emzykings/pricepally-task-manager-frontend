import { FiAlertTriangle } from 'react-icons/fi';

function OverdueAlert({ count, onClick }) {
  if (count === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
        <div className="bg-green-100 p-2 rounded-full">
          <FiAlertTriangle className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <p className="font-medium text-green-800">All Caught Up!</p>
          <p className="text-sm text-green-600">No overdue tasks</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-red-100 transition-colors duration-200"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="bg-red-100 p-2 rounded-full animate-pulse">
          <FiAlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <p className="font-medium text-red-800">Overdue Tasks Alert</p>
          <p className="text-sm text-red-600">
            {count} task{count !== 1 ? 's' : ''} past due date
          </p>
        </div>
      </div>
      <span className="text-red-600 text-sm font-medium hover:underline">
        View All →
      </span>
    </div>
  );
}

export default OverdueAlert;