import { Link } from 'react-router'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import { ctaBand } from '../../content/home'
import { company } from '../../content/site'
import BookCallButton from './BookCallButton'
import './CtaBand.css'

/** "Have an idea? Let's build it." band used at the bottom of most pages. */
export default function CtaBand() {
  return (
    <section className="section" aria-labelledby="cta-title">
      <Reveal className="card cta-band">
        <h2 id="cta-title">
          {ctaBand.title} <span className="grad">{ctaBand.highlight}</span>
        </h2>
        <p>{ctaBand.text}</p>
        <div className="cta-buttons">
          <BookCallButton className="btn btn-lg" />
          <Link to="/contact" className="btn btn-lg">
            Start a Project <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            className="btn btn-ghost btn-lg"
            href={`https://wa.me/${company.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
          </a>
        </div>
      </Reveal>
    </section>
  )
}
