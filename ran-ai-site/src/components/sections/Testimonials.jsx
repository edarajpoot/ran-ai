import { Star } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'
import { spotlight } from '../ui/spotlight'
import { testimonials } from '../../content/shared'
import './Testimonials.css'

const STARS = [0, 1, 2, 3, 4]

export default function Testimonials() {
  return (
    <section className="section" aria-labelledby="clients-title">
      <SectionHead id="clients-title" eyebrow="Clients" title="What our clients" highlight="say." />
      <ul className="grid-3" role="list">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.name} delay={i * 0.1}>
            <figure className="card spot quote" onMouseMove={spotlight}>
              <div className="stars" role="img" aria-label="5 out of 5 stars">
                {STARS.map((star) => (
                  <Star key={star} size={16} fill="#fbbf24" stroke="none" aria-hidden="true" />
                ))}
              </div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption className="quote-author">
                <span className="quote-avatar" aria-hidden="true">
                  {t.name[0]}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
