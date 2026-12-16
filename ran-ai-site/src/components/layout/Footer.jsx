import { Link } from 'react-router'
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../hero/Logo'
import BookCallButton from '../ui/BookCallButton'
import { company, navLinks } from '../../content/site'
import { services } from '../../content/services'
import { industries } from '../../content/industries'
import './Footer.css'

const YEAR = new Date().getFullYear()

// Small brand icons (lucide has no brand logos). Shown only when the link is set in site.js.
const SOCIAL_ICONS = {
  linkedin: {
    label: 'LinkedIn',
    path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75V21h-4v-5.2c0-1.24-.02-2.84-1.83-2.84-1.83 0-2.11 1.36-2.11 2.75V21H10V9.75Z',
  },
  github: {
    label: 'GitHub',
    path: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  },
  instagram: {
    label: 'Instagram',
    path: 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1Zm5.98-7.94a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.1 8.2c-.07-1.5-.41-2.82-1.5-3.9-1.08-1.09-2.4-1.43-3.9-1.5-1.54-.09-6.16-.09-7.7 0-1.5.07-2.82.41-3.9 1.5-1.09 1.08-1.43 2.4-1.5 3.9-.09 1.54-.09 6.16 0 7.7.07 1.5.41 2.82 1.5 3.9 1.08 1.09 2.4 1.43 3.9 1.5 1.54.09 6.16.09 7.7 0 1.5-.07 2.82-.41 3.9-1.5 1.09-1.08 1.43-2.4 1.5-3.9.09-1.54.09-6.16 0-7.7Z',
  },
}

export default function Footer() {
  const socials = Object.entries(company.socials).filter(([key, url]) => url && SOCIAL_ICONS[key])
  const pages = navLinks.filter((link) => link.to !== '/')

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Logo size={44} variant="small" />
              <span>{company.name}</span>
            </Link>
            <p>{company.tagline} We design, build and launch AI products for startups and enterprises.</p>
            <BookCallButton className="btn btn-sm" />
            {socials.length > 0 && (
              <div className="footer-socials">
                {socials.map(([key, url]) => (
                  <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={SOCIAL_ICONS[key].label}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d={SOCIAL_ICONS[key].path} />
                    </svg>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* link columns */}
          <nav className="footer-col" aria-label="Company">
            <h2>Company</h2>
            <ul role="list">
              {pages.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Services">
            <h2>Services</h2>
            <ul role="list">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services#${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Industries">
            <h2>Industries</h2>
            <ul role="list">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link to={`/industries#${industry.slug}`}>{industry.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2>Get in touch</h2>
            <ul role="list" className="footer-contact">
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{company.address}</span>
              </li>
              {company.whatsapp && (
                <li>
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
                    Chat on WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="footer-bottom">
          <small>
            © {YEAR} {company.name}. All rights reserved.
          </small>
          <button
            type="button"
            className="footer-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* large faint company name along the bottom edge (decoration) */}
      <div className="footer-wordmark" aria-hidden="true">
        {company.name}
      </div>
    </footer>
  )
}