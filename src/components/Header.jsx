import { FiPlus, FiRefreshCw } from 'react-icons/fi';
import useStore from '../store/useStore';

function Header() {
  const { openTaskModal, initializeApp, tasksLoading } = useStore();

  const handleRefresh = () => {
    initializeApp();
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 text-white font-bold text-xl w-10 h-10 rounded-lg flex items-center justify-center">
              P
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">PricePally</h1>
              <p className="text-xs text-gray-500 -mt-1">Task Manager</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={tasksLoading}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
              title="Refresh Data"
            >
              <FiRefreshCw className={`w-5 h-5 ${tasksLoading ? 'animate-spin' : ''}`} />
            </button>

            {/* Add Task Button */}
            <button
              onClick={() => openTaskModal()}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              <FiPlus className="w-5 h-5" />
              <span className="hidden sm:inline">Add Task</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;