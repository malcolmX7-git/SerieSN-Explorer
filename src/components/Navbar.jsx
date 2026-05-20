import { NavLink } from 'react-router-dom'
import { useFavoris } from '../context/FavorisContext'

export default function Navbar() {
  const { favoris, darkMode, toggleDarkMode } = useFavoris()

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand">
        <span className="navbar__name">SerieSN</span>
        <span className="navbar__tagline">Explorer</span>
      </NavLink>

      <nav className="navbar__nav" aria-label="Navigation principale">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
        >
          Accueil
        </NavLink>

        <NavLink
          to="/favoris"
          className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
        >
          Favoris
          {favoris.length > 0 && (
            <span className="navbar__badge" aria-label={`${favoris.length} favoris`}>
              {favoris.length}
            </span>
          )}
        </NavLink>

        <button
          className="navbar__theme-toggle"
          onClick={toggleDarkMode}
          aria-label={darkMode ? 'Activer le mode clair' : 'Activer le mode sombre'}
          title={darkMode ? 'Mode clair' : 'Mode sombre'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  )
}
