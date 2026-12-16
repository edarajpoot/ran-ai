import { useRef } from 'react'
import { m, useScroll, useTransform, backOut, easeIn, easeInOut } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import HeroCopy from './HeroCopy'
import Logo from './Logo'
import Pill from '../ui/Pill'
import { BURST_ITEMS, PARTICLES } from './burstItems'
import { showcase } from '../../content/home'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useViewport } from '../../hooks/useViewport'
import './Hero.css'
import './burstItems.css'

/*
  Scroll-driven hero. The section is several screens tall; its content sticks to
  the screen while `progress` runs from 0 to 1:

    0.00 – 0.12  hero text leaves, logo moves to the centre
    0.12 – 0.40  cards, badges and particles burst out of the logo
    0.30 – 0.44  "Ideas into products." and the CTA appear
    0.44 – 0.78  hold while items float
    0.78 – 0.95  everything is pulled back into the logo
*/

const hiddenWhenFaded = (opacity) => (opacity < 0.05 ? 'hidden' : 'visible')

export default function Hero() {
  const reduceMotion = usePrefersReducedMotion()
  return reduceMotion ? <StaticHero /> : <ScrollHero />
}

/** Shown to visitors who turned off animations in their device settings. */
function StaticHero() {
  const { mobile } = useViewport()
  return (
    <section className="hero-static" aria-label="Introduction">
      <div className="hero-copy">
        <HeroCopy />
      </div>
      <Logo variant="hero" size={mobile ? 280 : 420} />
    </section>
  )
}

function ScrollHero() {
  const sectionRef = useRef(null)
  const { width, height, mobile } = useViewport()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  // Passing the value through a function keeps every animation below in
  // JavaScript. Otherwise the browser's built-in scroll timeline takes over the
  // fades, misreads the start, and the hero text loads already partly faded.
  const progress = useTransform(scrollYProgress, (value) => value)

  const logoSize = mobile ? Math.min(270, height * 0.3) : Math.min(440, Math.max(340, width * 0.3), height * 0.55)

  // The "Ideas into products." stage: the free space between the headline at
  // the top and the button at the bottom. The logo and items are fitted into
  // it, so they never cover the text, even on short laptop screens.
  const titleBottom = height * 0.13 + (mobile ? 100 : 120)
  const ctaTop = height * 0.91 - (mobile ? 90 : 100)
  const stageSpace = Math.max(160, ctaTop - titleBottom)
  const stageCenter = (titleBottom + ctaTop) / 2
  // Phones: two photo cards in a row above the logo and two below it,
  // so the logo shrinks to fit the space between the rows.
  const rowGap = 14 // between a card row and the logo
  const edgeGap = 14 // between a card row and the heading / button text
  const minLogo = 150 // on short phones the cards shrink so the logo keeps at least this size
  const cardScale = Math.min(
    Math.min(200, (width - 44) / 2) / 260, // photo cards are 260 × 160
    (stageSpace - minLogo - 2 * (rowGap + edgeGap)) / 2 / 160,
  )
  const cardW = 260 * cardScale
  const cardH = 160 * cardScale
  const showcaseScale = mobile
    ? Math.max(0.4, Math.min(1.05, (stageSpace - 2 * (cardH + rowGap + edgeGap)) / logoSize))
    : Math.min(1.12, (stageSpace * 0.92) / logoSize)
  const shownLogo = logoSize * showcaseScale
  const heightFit = Math.min(1, stageSpace / 520)

  // How far items spread: sideways on desktop, more vertically on phones
  const spreadX = mobile ? Math.min(0.42, width / 1100) : Math.min(1.15, Math.max(0.6, width / 1440))
  const spreadY = (mobile ? 0.85 : spreadX) * heightFit
  const itemScale = (mobile ? 0.55 : Math.min(1, Math.max(0.7, width / 1440))) * Math.max(0.8, heightFit)
  // Photo cards are stacked two per side (265px apart, 160px tall), so on short
  // screens they shrink further to keep a gap between the top and bottom card.
  const photoScale = Math.min(itemScale, (265 * spreadY - 26) / 160)

  // where each item ends up on phones; null = not shown on phones
  const mobilePlace = (item) => {
    const sx = Math.sign(item.x)
    const sy = Math.sign(item.y)
    if (item.photo) return { x: sx * (cardW / 2 + 6), y: sy * (stageSpace / 2 - cardH / 2 - edgeGap), scale: cardScale }
    if (item.near) return { x: sx * Math.min(width / 2 - 46, shownLogo / 2 + 24), y: sy * shownLogo * 0.3, scale: 0.6 }
    return null
  }

  // hero text
  const copyOpacity = useTransform(progress, [0, 0.1], [1, 0])
  const copyY = useTransform(progress, [0, 0.11], [0, -140], { ease: easeInOut })
  const copyVisibility = useTransform(copyOpacity, hiddenWhenFaded)

  // logo
  // on phones the logo starts near the bottom of the screen, below the text
  // desktop: beside the text with a clear gap (same rule as the page headers)
  const logoStartX = mobile ? width / 2 : width >= 1080 ? width / 2 + 330 : width * 0.7
  const logoLeft = useTransform(progress, [0, 0.12], [logoStartX, width / 2], { ease: easeInOut })
  const logoTop = useTransform(
    progress,
    [0, 0.12],
    [mobile ? height - logoSize / 2 - 24 : height * 0.52, stageCenter],
    {
      ease: easeInOut,
    },
  )
  const logoScale = useTransform(
    progress,
    [0, 0.12, 0.78, 0.86, 0.95],
    [1, showcaseScale, showcaseScale, showcaseScale * 1.16, 0.5],
    { ease: easeInOut },
  )
  const logoOpacity = useTransform(progress, [0.9, 0.97], [1, 0])

  // burst effects
  const shockScale = useTransform(progress, [0.12, 0.22], [0.6, 6])
  const shockOpacity = useTransform(progress, [0.115, 0.12, 0.22], [0, 1, 0])
  const particleScale = useTransform(progress, [0.12, 0.3, 0.8, 0.9], [0, 1, 1, 0], { ease: easeInOut })
  const particleOpacity = useTransform(progress, [0.12, 0.16, 0.84, 0.9], [0, 1, 1, 0])
  const flashOpacity = useTransform(progress, [0.88, 0.91, 0.96], [0, 0.55, 0])

  // showcase headline and CTA
  const titleOpacity = useTransform(progress, [0.3, 0.38, 0.78, 0.83], [0, 1, 1, 0])
  const titleY = useTransform(progress, [0.3, 0.38], [30, 0])
  const ctaOpacity = useTransform(progress, [0.34, 0.42, 0.78, 0.83], [0, 1, 1, 0])
  const ctaY = useTransform(progress, [0.34, 0.42], [30, 0])
  const ctaVisibility = useTransform(ctaOpacity, hiddenWhenFaded)

  const gridY = useTransform(progress, [0, 1], [0, -600])

  return (
    <section ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero-sticky">
        <m.div className="hero-grid" style={{ backgroundPositionY: gridY }} aria-hidden="true" />

        <m.div className="hero-copy" style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}>
          <HeroCopy />
        </m.div>

        <m.div className="logo-anchor" style={{ left: logoLeft, top: logoTop }}>
          <m.div className="shock" style={{ scale: shockScale, opacity: shockOpacity }} aria-hidden="true" />
          <m.div
            style={{ scale: logoScale, opacity: logoOpacity }}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <div className="logo-center">
              <div className="logo-halo" aria-hidden="true" />
              <Logo variant="hero" size={logoSize} />
            </div>
          </m.div>
        </m.div>

        <div className="burst" style={{ top: stageCenter }} aria-hidden="true">
          <m.div className="particles" style={{ scale: particleScale, opacity: particleOpacity }}>
            {PARTICLES.map((p, i) => (
              <span
                key={i}
                style={{
                  left: p.x * spreadX,
                  top: p.y * spreadY,
                  width: p.size,
                  height: p.size,
                  background: p.color,
                  boxShadow: `0 0 ${6 + p.size * 2}px ${p.color}`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </m.div>
          {BURST_ITEMS.map((item, i) => {
            const place = mobile
              ? mobilePlace(item)
              : { x: item.x * spreadX, y: item.y * spreadY, scale: item.photo ? photoScale : itemScale }
            return place && <BurstItem key={i} index={i} item={item} place={place} progress={progress} />
          })}
        </div>

        <m.div className="showcase-title" style={{ opacity: titleOpacity, y: titleY }}>
          <Pill>{showcase.eyebrow}</Pill>
          <h2>
            {showcase.titlePlain}
            <span className="grad">{showcase.titleGradient}</span>
          </h2>
        </m.div>

        <m.div className="showcase-cta" style={{ opacity: ctaOpacity, y: ctaY, visibility: ctaVisibility }}>
          <p className="showcase-sub">{showcase.sub}</p>
          <Link to="/contact" className="btn btn-lg">
            Start a Project <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </m.div>

        <m.div className="flash" style={{ opacity: flashOpacity }} aria-hidden="true" />
        <m.div className="scroll-hint" style={{ opacity: copyOpacity }} aria-hidden="true">
          <span />
          Scroll
        </m.div>
      </div>
    </section>
  )
}

/** One flying item. `place`: where it settles ({ x, y } from the centre, and its scale). */
function BurstItem({ progress, item, index, place }) {
  const start = 0.12 + index * 0.008
  const out = useTransform(progress, [start, start + 0.12], [0, 1], { ease: backOut })
  const back = useTransform(progress, [0.78, 0.88], [0, 1], { ease: easeIn })
  const spin = ((index * 37) % 60) - 30

  const x = useTransform([out, back], ([o, b]) => place.x * o * (1 - b))
  const y = useTransform([out, back], ([o, b]) => place.y * o * (1 - b))
  const scale = useTransform([out, back], ([o, b]) => (0.15 + 0.85 * o) * place.scale * (1 - 0.85 * b))
  const rotate = useTransform([out, back], ([o, b]) => item.r + (1 - o) * spin * 3 + b * 140)
  const opacity = useTransform([out, back], ([o, b]) => Math.min(1, o * 3) * Math.max(0, 1 - b * 1.7))

  return (
    <m.div className="burst-item" style={{ x, y, scale, rotate, opacity }}>
      <div className={item.cube ? 'float float-spin' : 'float'} style={{ animationDelay: `${-index * 0.7}s` }}>
        {item.node}
      </div>
    </m.div>
  )
}