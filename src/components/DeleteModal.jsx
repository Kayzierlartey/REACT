import { useContactStore } from "../Store/useContactStore";

const DeleteModal = () => {
  const {
    selectedContact,
    showDeleteModal,
    setDeleteModal,
    deleteContact,
  } = useContactStore();

  if (!showDeleteModal) return null;

  const handleDelete = async () => {
    await deleteContact(selectedContact.id);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96 space-y-4">
        <h2 className="text-xl font-bold text-red-600">
          Delete Contact?
        </h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>{selectedContact.name}</strong>?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setDeleteModal(false)}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
