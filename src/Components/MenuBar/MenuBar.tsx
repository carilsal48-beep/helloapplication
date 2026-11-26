import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/accueil', label: 'Accueil' },
  { to: '/article', label: 'Article' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contacts', label: 'Contacts' },
]

export default function MenuBar() {
  return (
    <header className="topbar">
      <div className="brand">Logo</div>

      <nav className="main-nav" aria-label="Menu principal">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/connexion" className="login-btn">
        <span aria-hidden="true">⇢</span>
        <span>Connexion</span>
      </NavLink>
    </header>
  )
}