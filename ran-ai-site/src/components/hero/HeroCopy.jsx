import { m } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Pill from '../ui/Pill'
import BookCallButton from '../ui/BookCallButton'
import { hero } from '../../content/home'
import { show } from '../../content/site'
import CountUp from '../ui/CountUp'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

/** Headline, intro, buttons and stats of the first screen. */
export default function HeroCopy() {
  return (
    <m.div variants={container} initial="hidden" animate="show">
      <m.div variants={item}>
        <Pill>{hero.eyebrow}</Pill>
      </m.div>
      <m.h1 variants={item}>
        {hero.titleStart}
        <span className="grad">{hero.titleHighlight}</span>
        {hero.titleEnd}
      </m.h1>
      <m.p variants={item} className="hero-text">
        {hero.text}
      </m.p>
      <m.div variants={item} className="hero-buttons">
        <BookCallButton />
        <Link to="/contact" className="btn">
          Start a Project <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/portfolio" className="btn btn-ghost">
          See our work
        </Link>
      </m.div>
      {show.heroStats && (
        <m.dl variants={item} className="hero-stats">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} delay={0.9} />
              </dd>
            </div>
          ))}
        </m.dl>
      )}
    </m.div>
  )
}
