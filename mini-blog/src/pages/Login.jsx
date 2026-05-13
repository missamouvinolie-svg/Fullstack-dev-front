import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Login() {

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const success = login(email, password)

    if (success) {
      alert('Connexion réussie !')
    } else {
      alert('Email ou mot de passe incorrect')
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div>

      <h1>Connexion</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Se connecter
        </button>

      </form>

    </div>
  )
}

export default Login