import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import CtaBand from '../components/ui/CtaBand'
import { industries } from '../content/industries'
import { findProject } from '../content/projects'
import './IndustriesPage.css'

const EASE = [0.22, 1, 0.36, 1]

/*
  Industry showcase: a list of industries on the left (a row of buttons on
  phones) and one large panel on the right for the selected industry.
  Every panel is in the page's HTML, so search engines see all of them;
  only the selected one is shown.
*/
export default function IndustriesPage() {
  const { hash } = useLocation()
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])

  // /industries#healthcare opens that industry. This runs after the page
  // loads (not during the first render) so the prerendered HTML still matches.
  useEffect(() => {
    const index = industries.findIndex((industry) => `#${industry.slug}` === hash)
    // eslint-disable-next-line react/set-state-in-effect
    if (index >= 0) setActive(index)
  }, [hash])

  // arrow keys move between industries, like real tabs
  function onKeyDown(event) {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (active + keys[event.key] + industries.length) % industries.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="AI solutions for the industries we"
        highlight="know best."
        text="Every industry has its own data, rules and customers. We build AI and software that fit the way your sector really works."
      />

      <section className="section" aria-label="Industries we serve">
        <Reveal className="showcase">
          {/* targets for /industries#slug links */}
          {industries.map((industry) => (
            <span key={industry.slug} id={industry.slug} className="showcase-anchor" />
          ))}

          <div className="showcase-tabs" role="tablist" aria-label="Industries" aria-orientation="vertical">
            {industries.map((industry, i) => (
              <button
                key={industry.slug}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`tab-${industry.slug}`}
                aria-selected={i === active}
                aria-controls={`panel-${industry.slug}`}
                tabIndex={i === active ? 0 : -1}
                className={i === active ? 'showcase-tab is-active' : 'showcase-tab'}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
              >
                <span className="showcase-tab-icon">
                  <Icon name={industry.icon} size={20} />
                </span>
                <span className="showcase-tab-title">{industry.title}</span>
                <ArrowRight className="showcase-tab-arrow" size={18} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="showcase-stage">
            {industries.map((industry, i) => (
              <IndustryPanel key={industry.slug} industry={industry} index={i} hidden={i !== active} />
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  )
}

function IndustryPanel({ industry, index, hidden }) {
  const examples = industry.projects.map(findProject).filter(Boolean)
  const number = String(index + 1).padStart(2, '0')
  const total = String(industries.length).padStart(2, '0')

  return (
    <section
      id={`panel-${industry.slug}`}
      role="tabpanel"
      aria-labelledby={`tab-${industry.slug}`}
      hidden={hidden}
      className="showcase-panel"
    >
      {/* big faded icon in the corner */}
      <span className="showcase-watermark" aria-hidden="true">
        <Icon name={industry.icon} size={260} />
      </span>

      <m.div
        className="showcase-content"
        initial="hidden"
        animate={hidden ? 'hidden' : 'show'}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      >
        <m.div className="showcase-top" variants={fadeUp}>
          <span className="showcase-icon">
            <Icon name={industry.icon} size={28} />
          </span>
          <span className="showcase-count">
            {number} <span>/ {total}</span>
          </span>
        </m.div>

        <m.p className="service-tagline" variants={fadeUp}>
          {industry.tagline}
        </m.p>
        <m.h2 variants={fadeUp}>{industry.headline ?? industry.title}</m.h2>
        <m.p className="showcase-text" variants={fadeUp}>
          {industry.text}
        </m.p>

        <m.ul className="showcase-uses" variants={fadeUp}>
          {industry.useCases.map((useCase) => (
            <li key={useCase}>
              <span aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
              {useCase}
            </li>
          ))}
        </m.ul>

        <m.div className="showcase-footer" variants={fadeUp}>
          {examples.length > 0 && (
            <div className="showcase-projects">
              <span>Our work</span>
              {examples.map((project) => (
                <Link key={project.slug} to={`/portfolio/${project.slug}`}>
                  {project.title} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
          <Link to="/contact" className="btn">
            Discuss your project <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </m.div>
      </m.div>
    </section>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}
