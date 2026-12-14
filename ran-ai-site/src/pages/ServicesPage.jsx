import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import Process from '../components/sections/Process'
import Faq from '../components/ui/Faq'
import CtaBand from '../components/ui/CtaBand'
import { services } from '../content/services'
import { m } from 'framer-motion'
import './ServicesPage.css'

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="AI services built around your"
        highlight="business."
        text="Ran-AI provides end-to-end AI services focused on building reliable, scalable and business-aligned systems — from strategy to deployment and beyond."
      >
        <nav className="service-jump" aria-label="Services on this page">
          {services.map((service) => (
            <a key={service.slug} href={`#${service.slug}`}>
              {service.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="section service-list">
        {services.map((service, i) => (
          <Reveal as="section" key={service.slug} className="service-detail" aria-labelledby={`${service.slug}-title`}>
            <div id={service.slug} className="service-anchor" />
            <div className="service-main">
              {/* <div className="service-heading">
                <div className="service-icon">
                  <Icon name={service.icon} />
                </div>
                <span className="service-index">0{i + 1}</span>
              </div>
              <h2 id={`${service.slug}-title`}>{service.title}</h2>
              <p className="service-tagline">{service.tagline}</p>
              <p className="service-description">{service.description}</p> */}

              <m.div
                className="service-heading"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <m.div
                  className="service-icon"
                  whileHover={{ scale: 1.1, rotate: -8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon name={service.icon} />
                </m.div>

                <span className="service-index">0{i + 1}</span>
              </m.div>

              <m.h2
                id={`${service.slug}-title`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                {service.title}
              </m.h2>

              <m.p
                className="service-tagline"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.18 }}
              >
                {service.tagline}
              </m.p>

              <m.p
                className="service-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
              >
                {service.description}
              </m.p>

              <Link to="/contact" className="service-cta">
                Discuss your project <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="card service-side">
              <h3>What&apos;s included</h3>
              <ul className="check-list">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <h3>Tools &amp; methods</h3>
              <ul className="tags" aria-label={`Tools and methods for ${service.title}`}>
                {service.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Process />
      <Faq />
      <CtaBand />
    </>
  )
}
