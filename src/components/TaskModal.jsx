import { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import useStore from '../store/useStore';

function TaskModal() {
  const {
    isTaskModalOpen,
    closeTaskModal,
    selectedTask,
    teams,
    owners,
    defaults,
    createTask,
    updateTask,
    openTeamModal,
    openOwnerModal,
    openCommentModal,
  } = useStore();

  const isEditMode = !!selectedTask;

  const [formData, setFormData] = useState({
    task_name: '',
    team: '',
    task_owner: '',
    start_date: '',
    due_date: '',
    status: 'Not Started',
    year: '',
    quarter: '',
    comments: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isTaskModalOpen) {
      if (selectedTask) {
        setFormData({
          task_name: selectedTask.task_name || '',
          team: selectedTask.team || '',
          task_owner: selectedTask.task_owner || '',
          start_date: selectedTask.start_date || '',
          due_date: selectedTask.due_date || '',
          status: selectedTask.status || 'Not Started',
          year: selectedTask.year || defaults?.year || new Date().getFullYear(),
          quarter: selectedTask.quarter || defaults?.quarter || 'Q1',
          comments: selectedTask.comments || '',
        });
      } else {
        setFormData({
          task_name: '',
          team: '',
          task_owner: '',
          start_date: '',
          due_date: '',
          status: 'Not Started',
          year: defaults?.year || new Date().getFullYear(),
          quarter: defaults?.quarter || 'Q1',
          comments: '',
        });
      }
      setErrors({});
    }
  }, [isTaskModalOpen, selectedTask, defaults]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.task_name.trim()) newErrors.task_name = 'Task name is required';
    if (!formData.team) newErrors.team = 'Team is required';
    if (!formData.task_owner) newErrors.task_owner = 'Task owner is required';
    if (!formData.start_date) newErrors.start_date = 'Start date is required';
    if (!formData.due_date) newErrors.due_date = 'Due date is required';
    if (formData.start_date && formData.due_date && formData.due_date < formData.start_date) {
      newErrors.due_date = 'Due date cannot be before start date';
    }
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.quarter) newErrors.quarter = 'Quarter is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    if (formData.status === 'Done') {
      const previousStatus = selectedTask?.status;
      const hasComment = formData.comments && formData.comments.trim() !== '';
      if (!hasComment && (!isEditMode || previousStatus !== 'Done')) {
        openCommentModal({
          taskId: selectedTask?.id,
          formData: formData,
          isEditMode: isEditMode,
        });
        closeTaskModal();
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const taskData = { ...formData, year: parseInt(formData.year) };
      let result;
      if (isEditMode) {
        result = await updateTask(selectedTask.id, taskData);
      } else {
        result = await createTask(taskData);
      }
      if (result.success) {
        toast.success(isEditMode ? 'Task updated successfully!' : 'Task created successfully!');
        closeTaskModal();
      } else {
        toast.error(result.error || 'Something went wrong');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isTaskModalOpen}
      onClose={closeTaskModal}
      title={isEditMode ? 'Edit Task' : 'Create New Task'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Task Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="task_name"
            value={formData.task_name}
            onChange={handleChange}
            placeholder="Enter task name"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${
              errors.task_name ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.task_name && <p className="text-red-500 text-xs mt-1">{errors.task_name}</p>}
        </div>

        {/* Team & Owner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                name="team"
                value={formData.team}
                onChange={handleChange}
                className={`flex-1 px-3 py-2 border rounded-lg bg-white ${
                  errors.team ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.name}>{team.name}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={openTeamModal}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                title="Add New Team"
              >
                <FiPlus className="w-5 h-5" />
              </button>
            </div>
            {errors.team && <p className="text-red-500 text-xs mt-1">{errors.team}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Owner <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                name="task_owner"
                value={formData.task_owner}
                onChange={handleChange}
                className={`flex-1 px-3 py-2 border rounded-lg bg-white ${
                  errors.task_owner ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Owner</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.name}>{owner.name}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={openOwnerModal}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                title="Add New Owner"
              >
                <FiPlus className="w-5 h-5" />
              </button>
            </div>
            {errors.task_owner && <p className="text-red-500 text-xs mt-1">{errors.task_owner}</p>}
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg ${
                errors.start_date ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.start_date && <p className="text-red-500 text-xs mt-1">{errors.start_date}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg ${
                errors.due_date ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.due_date && <p className="text-red-500 text-xs mt-1">{errors.due_date}</p>}
          </div>
        </div>

        {/* Status, Year, Quarter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
            >
              {(defaults?.available_years || [2024, 2025, 2026]).map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quarter</label>
            <select
              name="quarter"
              value={formData.quarter}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
            >
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
              <option value="Q3">Q3</option>
              <option value="Q4">Q4</option>
            </select>
          </div>
        </div>

        {/* Comments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Comments
            {formData.status === 'Done' && <span className="text-red-500 ml-1">* Required for Done</span>}
          </label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Enter comments or notes"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={closeTaskModal}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : isEditMode ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default TaskModal;