import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import '../styles/App.css'

function Header() {
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="header">
      <Link to="/" className="header__brand">
        CountryPeek
      </Link>

      <nav className="header__nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/favourites" className="nav-link">
          Saved
        </Link>
        {isAuthenticated ? (
          <button onClick={logout} className="nav-link">
            Logout
          </button>
        ) : (
          <Link to="/signin" className="nav-link">
            Sign In
          </Link>
        )}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === 'light'
            ? 'Dark Mode'
            : 'Light Mode'}
        </button>
      </nav>
    </header>
  )
}

export default Header
