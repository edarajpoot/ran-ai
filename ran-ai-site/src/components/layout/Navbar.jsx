import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import Logo from '../hero/Logo'
import { company, navLinks } from '../../content/site'
import BookCallButton from '../ui/BookCallButton'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // close the mobile menu after navigating
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav">
      <Link to="/" className="brand" aria-label={`${company.name} home`}>
        <Logo size={40} variant="small" />
        <span>{company.name}</span>
      </Link>

      <nav id="main-menu" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main">
        <div className="nav-menu">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <BookCallButton className="btn btn-sm nav-cta" icon={false}>
          Book free consultation
        </BookCallButton>
      </nav>

      <ThemeToggle />

      <button
        type="button"
        className="menu-btn"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  )
}