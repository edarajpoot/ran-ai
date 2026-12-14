import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { m, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, Plus, Rocket } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import SectionHead from '../components/ui/SectionHead'
import Icon from '../components/ui/Icon'
import Pill from '../components/ui/Pill'
import PuzzleCube from '../components/ui/PuzzleCube'
import CtaBand from '../components/ui/CtaBand'
import BookCallButton from '../components/ui/BookCallButton'
import { spotlight } from '../components/ui/spotlight'
import { apply, journey, launchpad, launchpadFaq, perks, programs } from '../content/launchpad'
import './LaunchpadPage.css'

const EASE = [0.22, 1, 0.36, 1]
const list = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const rise = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }

export default function LaunchpadPage() {
  return (
    <>
      <PageHeader
        eyebrow={launchpad.eyebrow}
        title={launchpad.title}
        highlight={launchpad.highlight}
        text={launchpad.text}
      >
        <div className="launch-header-buttons">
          <a href="#apply" className="btn btn-lg">
            Apply now <ArrowRight size={18} aria-hidden="true" />
          </a>
          <BookCallButton className="btn btn-ghost btn-lg" />
        </div>
      </PageHeader>

      <Journey />

      {/* ---- programs ---- */}
      <section className="section" aria-labelledby="programs-title">
        <SectionHead id="programs-title" {...programs} />
        <m.ul className="programs" role="list" variants={list} {...inView}>
          {programs.items.map((program) => (
            <m.li key={program.name} variants={rise}>
              <article className={`card program${program.featured ? ' program-featured' : ''}`}>
                {program.badge && <span className="program-badge">{program.badge}</span>}
                <div className="service-icon">
                  <Icon name={program.icon} />
                </div>
                <h3>{program.name}</h3>
                <p className="program-duration">{program.duration}</p>
                <p className="program-for">{program.for}</p>
                <ul className="program-includes" role="list">
                  {program.includes.map((line) => (
                    <li key={line}>
                      <Check size={16} strokeWidth={3} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={program.featured ? 'btn' : 'btn btn-ghost'}>
                  Get started <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            </m.li>
          ))}
        </m.ul>
      </section>

      {/* ---- perks ---- */}
      <section className="section" aria-labelledby="perks-title">
        <SectionHead id="perks-title" {...perks} />
        <m.ul className="perks" role="list" variants={list} {...inView}>
          {perks.items.map((perk) => (
            <m.li key={perk.title} variants={rise}>
              <article className="card spot perk" onMouseMove={spotlight}>
                <div className="service-icon">
                  <Icon name={perk.icon} />
                </div>
                <div>
                  <h3>{perk.title}</h3>
                  <p>{perk.text}</p>
                </div>
              </article>
            </m.li>
          ))}
        </m.ul>
      </section>

      {/* ---- apply ---- */}
      <section id="apply" className="section" aria-labelledby="apply-title">
        <SectionHead id="apply-title" {...apply} />
        <m.div className="apply" variants={list} {...inView}>
          <m.div className="card apply-who" variants={rise}>
            <h3>{apply.whoTitle}</h3>
            <ul role="list">
              {apply.who.map((line) => (
                <li key={line}>
                  <span className="apply-check" aria-hidden="true">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </m.div>
          <m.div className="card apply-steps" variants={rise}>
            <ol>
              {apply.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="apply-buttons">
              <Link to="/contact" className="btn btn-lg">
                Apply now <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <BookCallButton className="btn btn-ghost btn-lg" />
            </div>
          </m.div>
        </m.div>
      </section>

      <LaunchpadFaq />
      <CtaBand />
    </>
  )
}

/** The five stages on a track. A rocket flies along it and lights each stage as you scroll. */
function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 75%'] })
  // keep it in JavaScript, not the browser's scroll timeline (see Hero.jsx)
  const progress = useTransform(scrollYProgress, (value) => value)
  const last = journey.steps.length - 1
  const [reached, setReached] = useState(-1)
  useMotionValueEvent(progress, 'change', (value) => setReached(value <= 0 ? -1 : Math.floor(value * last + 0.08)))

  return (
    <section ref={ref} className="section" aria-labelledby="journey-title">
      <SectionHead id="journey-title" {...journey} />
      <div className="journey">
        <div className="journey-track" aria-hidden="true">
          <m.div className="journey-fill" style={{ '--p': progress }} />
          <m.div className="journey-rocket" style={{ '--p': progress }}>
            <Rocket size={22} />
          </m.div>
        </div>
        <ol className="journey-steps">
          {journey.steps.map((step, i) => (
            <li key={step.title} className={i <= reached ? 'is-reached' : undefined}>
              <span className="journey-node">
                <Icon name={step.icon} />
              </span>
              <p className="journey-when">{step.when}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** FAQ beside the puzzle cube. One answer open at a time; it slides open smoothly. */
function LaunchpadFaq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section lp-faq" aria-labelledby="lp-faq-title">
      <m.div className="lp-faq-side" variants={list} {...inView}>
        <m.div variants={rise}>
          <Pill>{launchpadFaq.eyebrow}</Pill>
          <h2 id="lp-faq-title">
            {launchpadFaq.title} <span className="grad">{launchpadFaq.highlight}</span>
          </h2>
          <p className="lp-faq-text">{launchpadFaq.text}</p>
        </m.div>
        <m.div variants={rise}>
          <PuzzleCube />
        </m.div>
      </m.div>

      <div className="lp-faq-main">
        <m.ul className="lp-faq-list" role="list" variants={list} {...inView}>
          {launchpadFaq.items.map((item, i) => {
            const isOpen = open === i
            return (
              <m.li key={item.question} variants={rise} className={isOpen ? 'lp-faq-item is-open' : 'lp-faq-item'}>
                <h3>
                  <button
                    type="button"
                    id={`lp-faq-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`lp-faq-a${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="lp-faq-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="lp-faq-q">{item.question}</span>
                    <span className="lp-faq-icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div id={`lp-faq-a${i}`} role="region" aria-labelledby={`lp-faq-q${i}`} className="lp-faq-answer">
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </m.li>
            )
          })}
        </m.ul>

        <m.div
          className="card lp-faq-help"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
        >
          <div>
            <h3>{launchpadFaq.helpTitle}</h3>
            <p>{launchpadFaq.helpText}</p>
          </div>
          <BookCallButton className="btn" />
        </m.div>
      </div>
    </section>
  )
}