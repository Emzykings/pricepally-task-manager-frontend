import { FiEdit2, FiTrash2, FiAlertCircle } from 'react-icons/fi';
import useStore from '../store/useStore';
import StatusBadge from './StatusBadge';

function TasksTable() {
  const { 
    tasks, 
    tasksLoading, 
    openTaskModal, 
    openDeleteModal 
  } = useStore();

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (tasksLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500">Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiAlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">No Tasks Found</h3>
          <p className="text-gray-500 mb-4">
            Get started by creating your first task or adjust your filters.
          </p>
          <button
            onClick={() => openTaskModal()}
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Create First Task
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Task ID
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[200px]">
                Task Name
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Team
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Owner
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Start Date
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Due Date
              </th>
              <th className="text-center py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Duration
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="text-center py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Overdue
              </th>
              <th className="text-center py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Year
              </th>
              <th className="text-center py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Quarter
              </th>
              <th className="text-left py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[150px]">
                Comments
              </th>
              <th className="text-center py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <tr 
                key={task.id} 
                className={`hover:bg-gray-50 transition-colors duration-150 ${
                  task.overdue ? 'bg-red-50 hover:bg-red-100' : ''
                }`}
              >
                {/* Task ID */}
                <td className="py-4 px-4">
                  <span className="font-mono text-sm font-medium text-slate-700">
                    {task.task_id}
                  </span>
                </td>

                {/* Task Name */}
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-800 font-medium">
                    {task.task_name}
                  </span>
                </td>

                {/* Team */}
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">
                    {task.team}
                  </span>
                </td>

                {/* Owner */}
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">
                    {task.task_owner}
                  </span>
                </td>

                {/* Start Date */}
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">
                    {formatDate(task.start_date)}
                  </span>
                </td>

                {/* Due Date */}
                <td className="py-4 px-4">
                  <span className={`text-sm ${task.overdue ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                    {formatDate(task.due_date)}
                  </span>
                </td>

                {/* Duration */}
                <td className="py-4 px-4 text-center">
                  <span className="text-sm text-gray-600">
                    {task.task_duration} days
                  </span>
                </td>

                {/* Status */}
                <td className="py-4 px-4">
                  <StatusBadge status={task.status} />
                </td>

                {/* Overdue */}
                <td className="py-4 px-4 text-center">
                  {task.overdue ? (
                    <span className="inline-flex items-center gap-1 text-red-600 font-medium text-sm">
                      <FiAlertCircle className="w-4 h-4" />
                      Yes
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">No</span>
                  )}
                </td>

                {/* Year */}
                <td className="py-4 px-4 text-center">
                  <span className="text-sm text-gray-600">{task.year}</span>
                </td>

                {/* Quarter */}
                <td className="py-4 px-4 text-center">
                  <span className="text-sm text-gray-600">{task.quarter}</span>
                </td>

                {/* Comments */}
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-500 truncate block max-w-[150px]" title={task.comments || ''}>
                    {task.comments || '-'}
                  </span>
                </td>

                {/* Actions */}
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => openTaskModal(task)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
                      title="Edit Task"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openDeleteModal(task)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
                      title="Delete Task"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-700">{tasks.length}</span> task{tasks.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}

export default TasksTable;