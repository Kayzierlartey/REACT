import { useEffect } from "react";
import { useContactStore } from "../Store/useContactStore";

const ContactList = () => {
  const contacts = useContactStore((state) => state.contacts);
  const fetchContacts = useContactStore((state) => state.fetchContacts);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  return (
    <div>
      {contacts.length === 0 ? (
        <p></p>
      ) : (
        contacts.map((c) => (
          <div key={c.id}>
            {c.name} - {c.contact}
          </div>
        ))
      )}
    </div>
  );
};

export default ContactList;
