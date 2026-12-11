const ContactList = ({ contacts, onDelete }) => {
    if (contacts.length === 0) return <p>No contacts yet</p>;

    return (
        <div>
            <h2>Contacts ({contacts.length})</h2>
            <ul>
                {contacts.map((contact) => (
                    <li key={contact.id}>
                        <strong>{contact.name}</strong>
                        <div>Email: {contact.email}</div>
                        <div>Phone: {contact.phone}</div>
                        <div>Mother: {contact.mother}</div>
                        <div>Father: {contact.father}</div>
                        <div>Country: {contact.country}</div>
                        <div>City: {contact.city}</div>
                        <div>Nationality: {contact.nationality}</div>
                        <div>Message: {contact.message}</div>
                        <button onClick={() => onDelete(contact.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ContactList;