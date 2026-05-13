function ContactList({ contacts, deleteContact, editContact }) {
  return (
    <div>
      <h2>Liste des contacts</h2>

      {contacts.map((contact, index) => (
        <div key={index}>
          <h3>
            {contact.firstName} {contact.lastName}
          </h3>

          <p>{contact.email}</p>
          <p>{contact.phone}</p>

          <button onClick={() => editContact(contact, index)}>
            Modifier
          </button>

          <button onClick={() => deleteContact(index)}>
            Supprimer
          </button>

          <hr />
        </div>
      ))}
    </div>
  )
}

export default ContactList