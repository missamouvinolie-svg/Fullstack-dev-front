import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {

  const { user, logout } = useAuth()

  return (
    <nav>

      <h2>Mini Blog</h2>

      {user && (
        <p>
          Bienvenue {user.name}
        </p>
      )}

      <ul>

        <li>
          <Link to="/">Accueil</Link>
        </li>

        {!user && (
          <>
            <li>
              <Link to="/login">Connexion</Link>
            </li>

            <li>
              <Link to="/register">Inscription</Link>
            </li>
          </>
        )}

        {user && (
          <>
            <li>
              <Link to="/my-articles">
                Mes articles
              </Link>
            </li>

            <li>
              <Link to="/articles/new">
                Créer un article
              </Link>
            </li>

            <li>
              <button onClick={logout}>
                Déconnexion
              </button>
            </li>
          </>
        )}

      </ul>

    </nav>
  )
}

export default Navbar