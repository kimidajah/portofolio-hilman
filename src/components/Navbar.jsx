import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="brand">Hilman</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/about">Tentang</NavLink>
          <NavLink to="/projects">Proyek</NavLink>
          <NavLink to="/contact">Kontak</NavLink>
        </nav>
      </div>
    </header>
  )
}
