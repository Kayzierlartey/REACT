import { useState } from "react";
import { useContactStore } from "../Store/useContactStore";

const EditModal = () => {
  const {
    selectedContact,
    showEditModal,
    setEditModal,
    updateContact,
  } = useContactStore();

  const [name, setName] = useState(selectedContact?.name || "");
  const [contact, setContact] = useState(selectedContact?.contact || "");

  if (!showEditModal) return null;

  const handleUpdate = async () => {
    await updateContact(selectedContact.id, { name, contact });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96 space-y-4">
        <h2 className="text-xl font-bold">Edit Contact</h2>

        <input
          type="text"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          className="w-full border p-2 rounded"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setEditModal(false)}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
