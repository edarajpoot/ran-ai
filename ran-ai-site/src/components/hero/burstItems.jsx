// Everything that bursts out of the logo in the hero.
// x / y: final offset from the centre in px (at a 1440px-wide screen)
// r:     resting rotation in degrees
// On phones (see mobilePlace in Hero.jsx) the photo cards go above and below
// the logo, the `near` badges sit beside it, and everything else is hidden.

import { Cloud, HeartPulse, Landmark, Truck } from 'lucide-react'
import { Badge, PhotoCard } from './BurstVisuals'

const cube = (x, y, size, r) => ({
  x,
  y,
  r,
  cube: true,
  node: <div className="cube" style={{ width: size, height: size }} />,
})

// Industry photo cards. TODO: swap the placeholder photos in /public/hero for full-size originals.
const industry = (x, y, r, card) => ({
  x,
  y,
  r,
  photo: true,
  node: <PhotoCard {...card} side={x < 0 ? 'left' : 'right'} />,
})

export const BURST_ITEMS = [
  industry(-480, -90, -4, {
    label: 'Logistics',
    caption: 'Smart route planning',
    Icon: Truck,
    image: '/hero/logistics.jpg',
  }),
  industry(-455, 175, 3, { label: 'SaaS', caption: 'AI copilots & automation', Icon: Cloud, image: '/hero/saas.jpg' }),
  industry(480, -90, 4, {
    label: 'Healthcare',
    caption: 'Faster, smarter care',
    Icon: HeartPulse,
    image: '/hero/healthcare.jpg',
  }),
  industry(455, 175, -3, {
    label: 'Finance',
    caption: 'Fraud detection & insights',
    Icon: Landmark,
    image: '/hero/finance.jpg',
  }),
  { x: -250, y: -150, r: -6, near: true, node: <Badge color="#61dafb">React</Badge> },
  { x: 255, y: -150, r: 5, near: true, node: <Badge color="#54c5f8">Flutter</Badge> },
  { x: -250, y: 250, r: 4, near: true, node: <Badge color="#8cc84b">Node.js</Badge> },
  { x: 250, y: 255, r: -5, near: true, node: <Badge color="#ff9900">AWS</Badge> },
  { x: -720, y: -260, r: -10, node: <Badge color="#ffd43b">Python</Badge> },
  { x: 730, y: -300, r: 9, node: <Badge color="#a259ff">Figma</Badge> },
  { x: -770, y: 120, r: 8, node: <Badge color="#3178c6">TypeScript</Badge> },
  { x: 740, y: -130, r: -8, node: <Badge color="#10b981">OpenAI</Badge> },
  { x: -300, y: 40, r: -10, node: <div className="glyph">&lt;/&gt;</div> },
  { x: 300, y: 140, r: 10, node: <div className="glyph">{'{ }'}</div> },
  cube(-700, 330, 70, -20),
  cube(700, 330, 84, 25),
  cube(-600, -360, 56, 30),
  cube(620, -380, 64, -15),
  cube(-900, -60, 90, 12),
  cube(920, -150, 76, -28),
  cube(-380, -330, 44, 18),
  cube(380, -350, 48, -22),
]

// Seeded random numbers, so particles are identical on the server and in the browser.
function seededRandom(seed) {
  let value = seed
  return () => (value = (value * 16807) % 2147483647) / 2147483647
}

const random = seededRandom(7)
const PARTICLE_COLORS = ['#a5f3fc', '#c4b5fd', '#fde68a']

export const PARTICLES = Array.from({ length: 70 }, () => {
  const angle = random() * Math.PI * 2
  const distance = 220 + random() * 820
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance * 0.75,
    size: 2 + random() * 5,
    color: PARTICLE_COLORS[random() < 0.6 ? 0 : random() < 0.5 ? 1 : 2],
    delay: random() * 3,
  }
})