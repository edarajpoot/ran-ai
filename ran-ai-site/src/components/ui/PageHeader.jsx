import { m } from 'framer-motion'
import Logo from '../hero/Logo'
import Pill from './Pill'
import './PageHeader.css'

const EASE = [0.22, 1, 0.36, 1]
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

/** Top of every inner page: eyebrow, big heading with a gradient highlight, intro. */
export default function PageHeader({ eyebrow, title, highlight, text, children }) {
  return (
    <header className="page-header">
      <div className="page-header-grid" aria-hidden="true" />
      <div className="page-header-logo" aria-hidden="true">
        <div className="logo-halo" />
        <Logo variant="hero" size={460} decorative />
      </div>
      <m.div className="page-header-inner" variants={container} initial="hidden" animate="show">
        <m.div variants={item}>
          <Pill>{eyebrow}</Pill>
        </m.div>
        <m.h1 variants={item}>
          {title} {highlight && <span className="grad">{highlight}</span>}
        </m.h1>
        {text && (
          <m.p variants={item} className="page-header-text">
            {text}
          </m.p>
        )}
        {children && <m.div variants={item}>{children}</m.div>}
      </m.div>
    </header>
  )
}