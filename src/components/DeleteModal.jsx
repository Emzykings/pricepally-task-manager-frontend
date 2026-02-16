import { useState } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import useStore from '../store/useStore';

function DeleteModal() {
  const { isDeleteModalOpen, closeDeleteModal, selectedTask, deleteTask } = useStore();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!selectedTask) return;
    setIsDeleting(true);
    try {
      const result = await deleteTask(selectedTask.id);
      if (result.success) {
        toast.success('Task deleted!');
        closeDeleteModal();
      } else {
        toast.error(result.error || 'Failed to delete');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} title="Delete Task" size="sm">
      <div className="text-center py-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiAlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        <h3 className="text-lg font-medium text-gray-800 mb-2">Are you sure?</h3>
        <p className="text-gray-500 mb-2">You are about to delete:</p>
        {selectedTask && (
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <p className="font-mono text-sm text-gray-600">{selectedTask.task_id}</p>
            <p className="font-medium text-gray-800">{selectedTask.task_name}</p>
          </div>
        )}
        <p className="text-sm text-red-600">This action cannot be undone.</p>
      </div>
      <div className="flex justify-center gap-3 pt-4 border-t">
        <button onClick={closeDeleteModal} className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
          Cancel
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg disabled:opacity-50"
        >
          {isDeleting ? 'Deleting...' : 'Delete Task'}
        </button>
      </div>
    </Modal>
  );
}

export default DeleteModal;