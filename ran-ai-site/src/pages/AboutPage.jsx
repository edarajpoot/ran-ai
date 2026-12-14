import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Pill from '../components/ui/Pill'
import SectionHead from '../components/ui/SectionHead'
import Icon from '../components/ui/Icon'
import CountUp from '../components/ui/CountUp'
import Logo from '../components/hero/Logo'
import Process from '../components/sections/Process'
import CtaBand from '../components/ui/CtaBand'
import { tilt, resetTilt } from '../components/ui/tilt'
import { about, explore, mission, reasons, stats, team, values, valuesHead, vision } from '../content/about'
import { show } from '../content/site'
import './AboutPage.css'

const EASE = [0.22, 1, 0.36, 1]

// children appear one after another when their list scrolls into view
const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const rise = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
}
const slideIn = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
}
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }
const photoIn = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
}

/** Text on one side, a three-photo collage on the other. `reverse` puts the photos first. */
function Feature({ id, block, reverse }) {
  const ref = useRef(null)
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const progress = useTransform(raw, (value) => value) // keep it in JavaScript (see Hero.jsx)
  // the tall photo moves a little slower than the small ones, giving depth while scrolling
  const smallY = useTransform(progress, [0, 1], [30, -30])
  const tallY = useTransform(progress, [0, 1], [-30, 30])

  return (
    <section ref={ref} className={`section feature${reverse ? ' feature-reverse' : ''}`} aria-labelledby={id}>
      <m.div className="feature-text" variants={list} {...inView}>
        <m.div variants={slideIn}>
          <Pill>{block.eyebrow}</Pill>
        </m.div>
        <m.h2 id={id} variants={slideIn}>
          {block.title} <span className="grad">{block.highlight}</span>
        </m.h2>
        <m.p variants={slideIn}>{block.text}</m.p>
      </m.div>

      <m.div className="collage" variants={list} {...inView}>
        <m.div className="collage-col" style={{ y: smallY }}>
          {block.images.slice(0, 2).map((image) => (
            <m.figure key={image.src} className="collage-photo" variants={photoIn}>
              <img src={image.src} alt={image.alt} loading="lazy" width="480" height="360" />
            </m.figure>
          ))}
        </m.div>
        <m.div className="collage-col" style={{ y: tallY }}>
          <m.figure className="collage-photo collage-tall" variants={photoIn}>
            <img src={block.images[2].src} alt={block.images[2].alt} loading="lazy" width="480" height="740" />
          </m.figure>
        </m.div>
      </m.div>
    </section>
  )
}

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

export default function AboutPage() {
  // the logo drifts and turns slightly while the story scrolls past
  const storyRef = useRef(null)
  const { scrollYProgress: rawProgress } = useScroll({ target: storyRef, offset: ['start end', 'end start'] })
  // run in JavaScript, not the browser's scroll timeline (see Hero.jsx)
  const scrollYProgress = useTransform(rawProgress, (value) => value)
  const logoY = useTransform(scrollYProgress, [0, 1], [70, -70])
  const logoRotate = useTransform(scrollYProgress, [0, 1], [-8, 8])

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Building the future of intelligent"
        highlight="enterprise."
        text={about.intro}
      />

      {/* ---- numbers ---- */}
      <section className="section about-stats-wrap" aria-label="Ran-AI in numbers">
        <m.p
          className="about-stats-intro"
          initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          We build intelligent systems that transform how businesses operate, scale, and grow.
        </m.p>

        <m.dl className="card about-stats" variants={list} {...inView}>
          {stats.map((stat) => (
            <m.div
              key={stat.label}
              variants={rise}
              className="about-stat-item"
              whileHover={{
                y: -8,
                scale: 1.06,
                transition: { type: 'spring', stiffness: 300, damping: 15 },
              }}
            >
              <dt>{stat.label}</dt>
              <dd className="grad">
                <CountUp value={stat.value} />
              </dd>
            </m.div>
          ))}
        </m.dl>
      </section>

      {/* ---- mission and vision ---- */}
      <Feature id="mission-title" block={mission} />
      <Feature id="vision-title" block={vision} reverse />

      {/* ---- values ---- */}
      <section className="section" aria-labelledby="values-title">
        <SectionHead id="values-title" {...valuesHead} />
        <m.ul className="values-grid" role="list" variants={list} {...inView}>
          {values.map((value) => (
            <m.li key={value.title} variants={rise}>
              <article className="card spot tilt value" onMouseMove={tilt} onMouseLeave={resetTilt}>
                <div className="service-icon value-icon">
                  <Icon name={value.icon} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            </m.li>
          ))}
        </m.ul>
      </section>

      {/* ---- how AI transforms businesses ---- */}
      <section className="section" aria-labelledby="explore-title">
        <SectionHead
          id="explore-title"
          eyebrow="AI in action"
          title="Explore how AI transforms"
          highlight="modern businesses."
        />
        <m.ul className="explore-grid" role="list" variants={list} {...inView}>
          {explore.map((item) => (
            <m.li key={item.title} variants={rise}>
              <article className="explore-card tilt" tabIndex={0} onMouseMove={tilt} onMouseLeave={resetTilt}>
                <img src={item.image} alt="" loading="lazy" width="600" height="460" />
                <div className="explore-info">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </m.li>
          ))}
        </m.ul>
      </section>

      {/* ---- story ---- */}
      <section ref={storyRef} className="section about-story" aria-labelledby="story-title">
        <m.div className="about-story-text" variants={list} {...inView}>
          <m.h2 id="story-title" variants={slideIn}>
            Our story
          </m.h2>
          {about.story.map((paragraph) => (
            <m.p key={paragraph.slice(0, 24)} variants={slideIn}>
              {paragraph}
            </m.p>
          ))}
        </m.div>
        <m.div className="about-logo" style={{ y: logoY, rotate: logoRotate }}>
          <div className="about-orbit" aria-hidden="true" />
          <div className="logo-halo" aria-hidden="true" />
          <Logo variant="hero" size={380} />
        </m.div>
      </section>

      {/* ---- why us ---- */}
      <section className="section why" aria-labelledby="why-title">
        <SectionHead id="why-title" eyebrow="Why Ran-AI" title="Why companies" highlight="choose us." />
        <m.ul className="why-list" variants={list} {...inView}>
          {reasons.map((reason) => (
            <m.li key={reason} variants={slideIn}>
              <span className="why-check" aria-hidden="true">
                <Check size={16} strokeWidth={3} />
              </span>
              {reason}
            </m.li>
          ))}
        </m.ul>
      </section>

      {/* ---- team ---- */}
      {show.team && (
        <section className="section" aria-labelledby="team-title">
          <SectionHead id="team-title" eyebrow="Our team" title="The people behind" highlight="Ran-AI." />
          <m.ul className="team-grid" role="list" variants={list} {...inView}>
            {team.map((member, i) => (
              <m.li key={`${member.role}-${i}`} variants={rise}>
                <figure className="member" tabIndex={0}>
                  {member.photo ? (
                    <img src={member.photo} alt="" className="member-photo" loading="lazy" width="400" height="500" />
                  ) : (
                    <span className="member-photo member-initials" aria-hidden="true">
                      {initials(member.name)}
                    </span>
                  )}
                  {/* name and role slide up on hover */}
                  <figcaption className="member-info">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </figcaption>
                </figure>
              </m.li>
            ))}
          </m.ul>
        </section>
      )}

      <Process />
      <CtaBand />
    </>
  )
}
