import { Link } from 'react-router'
import Logo from '../hero/Logo'
import { company, navLinks } from '../../content/site'
import './Footer.css'

const YEAR = new Date().getFullYear()

const SOCIAL_LABELS = { linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram' }

export default function Footer() {
  const socials = Object.entries(company.socials).filter(([, url]) => url)

  return (
    <footer className="footer">
      <div className="brand">
        <Logo size={40} variant="small" />
        <span>{company.name}</span>
      </div>

      <nav className="footer-links" aria-label="Footer">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
        {socials.map(([key, url]) => (
          <a key={key} href={url} target="_blank" rel="noreferrer">
            {SOCIAL_LABELS[key] ?? key}
          </a>
        ))}
      </nav>

      <small>
        © {YEAR} {company.name}. {company.tagline}
      </small>
    </footer>
  )
}
