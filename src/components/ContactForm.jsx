import React, { useState } from "react";
import { useContactStore } from "../Store/useContactStore";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const addContact = useContactStore((state) => state.addContact);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !contact) return;

    await addContact({ name, contact });

    
    setName("");
    setContact("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border rounded p-2"
      />

      <input
        type="text"
        placeholder="Your number"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className="w-full border rounded p-2"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
