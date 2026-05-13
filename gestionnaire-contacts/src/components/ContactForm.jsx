import { useState, useEffect } from 'react'

function ContactForm({ addContact, editingContact }) {

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  })

  useEffect(() => {
    if (editingContact) {
      setFormData(editingContact)
    }
  }, [editingContact])

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    addContact(formData)

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter un contact</h2>

      <input
        type="text"
        name="firstName"
        placeholder="Prénom"
        value={formData.firstName}
        onChange={handleChange}
      />

      <input
        type="text"
        name="lastName"
        placeholder="Nom"
        value={formData.lastName}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="tel"
        name="phone"
        placeholder="Téléphone"
        value={formData.phone}
        onChange={handleChange}
      />

      <button type="submit">
        Ajouter
      </button>
    </form>
  )
}

export default ContactForm