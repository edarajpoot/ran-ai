import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'
import { spotlight } from '../ui/spotlight'
import { services } from '../../content/services'
import './ServicesPreview.css'

/** Home page: one card per service, each linking to its section on /services. */
export default function ServicesPreview() {
  return (
    <section className="section" aria-labelledby="services-title">
      <SectionHead
        id="services-title"
        eyebrow="Services"
        title="AI services built around your"
        highlight="business."
        text="Ran-AI provides end-to-end AI services focused on building reliable, scalable and business-aligned systems."
      />
      <ul className="grid-3" role="list">
        {services.map((service, i) => (
          <Reveal as="li" key={service.slug} delay={(i % 3) * 0.1}>
            <article className="card spot service" onMouseMove={spotlight}>
              <div className="service-icon">
                <Icon name={service.icon} />
              </div>
              <h3>
                <Link to={`/services#${service.slug}`} className="service-link">
                  {service.title}
                </Link>
              </h3>
              <p className="service-tagline">{service.tagline}</p>
              <p className="service-text">{service.short}</p>
              {/* <ul className="service-features">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span className="service-check" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul> */}
              <span className="service-more" aria-hidden="true">
                Learn more <ArrowRight size={16} />
              </span>
            </article>
          </Reveal>
        ))}
      </ul>
      <div className="section-action">
        <Link to="/services" className="btn btn-ghost">
          Explore all services <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
