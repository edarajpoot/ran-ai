import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import ContactForm from './ContactForm'
import Reveal from '../ui/Reveal'
import { company } from '../../content/site'
import BookCallButton from '../ui/BookCallButton'
import './Contact.css'

const NEXT_STEPS = [
  'We reply within one business day.',
  'A short call to understand your goals.',
  'A written estimate with scope, timeline and price.',
]

/** Contact details, what happens next, and the contact form. */
export default function Contact() {
  const phoneHref = `tel:${company.phone.replace(/\s/g, '')}`

  return (
    <section className="section" aria-labelledby="contact-title">
      <Reveal className="card contact">
        <div>
          <h2 id="contact-title" className="contact-title">
            Talk to us <span className="grad">directly</span>
          </h2>

          <address className="contact-list">
            <a href={`mailto:${company.email}`}>
              <Mail size={18} aria-hidden="true" />
              {company.email}
            </a>
            <a href={phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {company.phone}
            </a>
            <span>
              <MapPin size={18} aria-hidden="true" />
              {company.address}
            </span>
          </address>

          <div className="button-row">
            <BookCallButton />
            <a className="btn btn-ghost" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>

          <h3 className="next-title">What happens next</h3>
          <ol className="next-steps">
            {NEXT_STEPS.map((step, i) => (
              <li key={step}>
                <span aria-hidden="true">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <ContactForm />
      </Reveal>
    </section>
  )
}
