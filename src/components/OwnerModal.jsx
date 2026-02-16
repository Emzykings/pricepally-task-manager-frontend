import { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from './Modal';
import useStore from '../store/useStore';

function OwnerModal() {
  const { isOwnerModalOpen, closeOwnerModal, createOwner } = useStore();
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setName('');
    setError('');
    closeOwnerModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Owner name is required');
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await createOwner(name.trim());
      if (result.success) {
        toast.success(`Owner "${name}" added!`);
        handleClose();
      } else {
        setError(result.error || 'Failed to add owner');
      }
    } catch (error) {
      setError('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOwnerModalOpen} onClose={handleClose} title="Add New Task Owner" size="sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Owner Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            placeholder="Enter owner name"
            autoFocus
            className={`w-full px-3 py-2 border rounded-lg ${error ? 'border-red-500' : 'border-gray-300'}`}
          />
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button type="button" onClick={handleClose} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg disabled:opacity-50">
            {isSubmitting ? 'Adding...' : 'Add Owner'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default OwnerModal;