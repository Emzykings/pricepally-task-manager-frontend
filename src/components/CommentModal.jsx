import { useState } from 'react';
import { FiMessageSquare } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import useStore from '../store/useStore';

function CommentModal() {
  const { isCommentModalOpen, closeCommentModal, pendingStatusChange, createTask, updateTask } = useStore();
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setComment('');
    setError('');
    closeCommentModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Comment is required when marking task as Done');
      return;
    }
    if (!pendingStatusChange) return;

    setIsSubmitting(true);
    try {
      const { taskId, formData, isEditMode } = pendingStatusChange;
      const taskData = { ...formData, comments: comment.trim(), year: parseInt(formData.year) };
      
      let result;
      if (isEditMode) {
        result = await updateTask(taskId, taskData);
      } else {
        result = await createTask(taskData);
      }
      
      if (result.success) {
        toast.success(isEditMode ? 'Task updated!' : 'Task created!');
        handleClose();
      } else {
        setError(result.error || 'Something went wrong');
      }
    } catch (error) {
      setError('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isCommentModalOpen} onClose={handleClose} title="Completion Comment Required" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="text-center py-2">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiMessageSquare className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">Task Marked as Done</h3>
          <p className="text-gray-500">Please provide a completion comment.</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Completion Comment <span className="text-red-500">*</span>
          </label>
          <textarea
            value={comment}
            onChange={(e) => { setComment(e.target.value); setError(''); }}
            placeholder="Describe what was accomplished..."
            rows={4}
            autoFocus
            className={`w-full px-3 py-2 border rounded-lg resize-none ${error ? 'border-red-500' : 'border-gray-300'}`}
          />
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button type="button" onClick={handleClose} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : 'Complete Task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default CommentModal;