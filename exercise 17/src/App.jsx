import { useState } from "react";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";

export default function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (contact) => {
    setContacts((prev) => [...prev, contact]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div>
      <ContactForm onAddContact={addContact} />
      <ContactList contacts={contacts} onDelete={deleteContact} />
    </div>
  );
}