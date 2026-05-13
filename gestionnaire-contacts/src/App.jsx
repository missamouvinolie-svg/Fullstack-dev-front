import { useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'

function App() {

  const [contacts, setContacts] = useState([
    {
      firstName: "Flora",
      lastName: "Missamou",
      email: "flora@gmail.com",
      phone: "0700000000"
    },
    {
      firstName: "Jean",
      lastName: "Dupont",
      email: "jean@gmail.com",
      phone: "0600000000"
    }
  ])

  const [search, setSearch] = useState('')

  const [editingIndex, setEditingIndex] = useState(null)
  const [editingContact, setEditingContact] = useState(null)

  const addContact = (newContact) => {
    if (editingIndex !== null) {
      const updatedContacts = contacts.map((contact, index) =>
        index === editingIndex ? newContact : contact
      )

      setContacts(updatedContacts)
      setEditingIndex(null)
      setEditingContact(null)

    } else {
      setContacts([...contacts, newContact])
    }
  }

  const deleteContact = (indexToDelete) => {
    const updatedContacts = contacts.filter(
      (contact, index) => index !== indexToDelete
    )

    setContacts(updatedContacts)
  }

  const editContact = (contact, index) => {
    setEditingContact(contact)
    setEditingIndex(index)
  }

  const filteredContacts = contacts.filter((contact) =>
    contact.firstName.toLowerCase().includes(search.toLowerCase()) ||
    contact.lastName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>

      <h1>Gestionnaire de contacts</h1>

      <input
        type="text"
        placeholder="Rechercher un contact..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ContactForm
        addContact={addContact}
        editingContact={editingContact}
      />

      <ContactList
        contacts={filteredContacts}
        deleteContact={deleteContact}
        editContact={editContact}
      />

    </div>
  )
}

export default App