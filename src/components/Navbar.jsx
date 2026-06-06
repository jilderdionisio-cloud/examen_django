import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand">
        JsonFeed
      </NavLink>
      <nav className="navbar__links" aria-label="Principal">
        <NavLink to="/">Posts</NavLink>
        <NavLink to="/entities">Entidades</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
