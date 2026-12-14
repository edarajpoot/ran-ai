import { useId } from 'react'
import { company } from '../../content/site'
import './Logo.css'

/*
  The Ran-AI logo redrawn as SVG: an "R" built from a network mesh, "an" in the
  bowl, three orbits with electrons and "AI".

    <Logo variant="hero" size={420} />  animated (draws in, pulses, orbits)
    <Logo variant="small" size={40} />   static, thicker lines for icon sizes
    decorative                          hide from screen readers (when the
                                        company name is already next to it)
*/

// ---- the R mesh: pairs of rails with zig-zag bracing between them ----------
const STEM = [
  [
    [130, 112],
    [130, 146],
    [130, 180],
    [130, 214],
    [130, 250],
    [130, 288],
  ],
  [
    [156, 138],
    [156, 166],
    [156, 190],
    [156, 214],
    [156, 250],
    [156, 288],
  ],
]
const TOP = [
  [
    [130, 112],
    [168, 112],
    [204, 112],
    [236, 112],
  ],
  [
    [156, 138],
    [182, 138],
    [206, 138],
    [228, 138],
  ],
]
const BOWL = [
  [
    [236, 112],
    [266, 121],
    [284, 146],
    [285, 174],
    [270, 200],
    [238, 214],
  ],
  [
    [228, 138],
    [246, 144],
    [257, 160],
    [257, 178],
    [246, 191],
    [226, 192],
  ],
]
const MIDDLE = [
  [
    [238, 214],
    [200, 214],
    [156, 214],
  ],
  [
    [226, 192],
    [192, 190],
    [156, 190],
  ],
]
const LEG = [
  [
    [186, 214],
    [206, 240],
    [226, 266],
    [244, 292],
  ],
  [
    [216, 214],
    [238, 240],
    [258, 266],
    [278, 292],
  ],
]
const PAIRS = [STEM, TOP, BOWL, MIDDLE, LEG]

const RAILS = PAIRS.flat()
const BRACES = [
  ...PAIRS.flatMap(([outer, inner]) =>
    outer.flatMap((point, i) => [inner[i] && [point, inner[i]], inner[i + 1] && [point, inner[i + 1]]]),
  ).filter(Boolean),
  [STEM[0][5], STEM[1][5]],
  [LEG[0][3], LEG[1][3]],
]
const NODES = [...new Map(RAILS.flat().map((p) => [p.join(','), p])).values()]

// ---- orbits: [radius x, radius y, rotation] ---------------------------------
const ORBITS = [
  [192, 44, -8],
  [168, 82, 52],
  [168, 82, -52],
]

const toPoints = (rail) => rail.map((p) => p.join(',')).join(' ')
const ellipsePath = (rx, ry) => `M${200 - rx},205 a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0`

export default function Logo({ size = 400, variant = 'hero', decorative = false, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const glowId = `glow-${uid}`
  const lineId = `line-${uid}`
  const animated = variant === 'hero'
  const glow = animated ? `url(#${glowId})` : undefined
  const labelled = animated && !decorative

  return (
    <svg
      className={`logo-svg logo-${variant} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? `${company.name} logo` : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      <defs>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#4f6bff" />
        </linearGradient>
      </defs>

      {/* orbits and electrons */}
      <g filter={glow}>
        {ORBITS.map(([rx, ry, rotation], i) => {
          const path = ellipsePath(rx, ry)
          return (
            <g key={i} className={`lg-orbit lg-orbit-${i}`}>
              <g transform={`rotate(${rotation} 200 205)`}>
                <path d={path} className="lg-orbit-path" stroke={`url(#${lineId})`} pathLength="1" />
                {animated && i < 2 && (
                  <circle r="7" className="lg-electron">
                    <animateMotion dur={`${9 + i * 4}s`} begin={`${-i * 3}s`} repeatCount="indefinite" path={path} />
                  </circle>
                )}
                {animated && (
                  <circle r="3" className="lg-spark">
                    <animateMotion
                      dur={`${5 + i * 2}s`}
                      begin={`${-i * 1.7}s`}
                      repeatCount="indefinite"
                      path={path}
                      keyPoints="1;0"
                      keyTimes="0;1"
                      calcMode="linear"
                    />
                  </circle>
                )}
              </g>
            </g>
          )
        })}
      </g>

      {/* the R */}
      <g filter={glow}>
        {BRACES.map(([a, b], i) => (
          <line
            key={i}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            className="lg-brace"
            pathLength="1"
            style={{ animationDelay: `${0.4 + i * 0.025}s` }}
          />
        ))}
        {RAILS.map((rail, i) => (
          <polyline
            key={i}
            points={toPoints(rail)}
            className="lg-rail"
            pathLength="1"
            style={{ animationDelay: `${0.1 + i * 0.08}s` }}
          />
        ))}
        {animated &&
          RAILS.map((rail, i) => (
            <polyline
              key={i}
              points={toPoints(rail)}
              className="lg-signal"
              pathLength="1"
              style={{ animationDelay: `${2 + i * 0.37}s`, animationDuration: `${2.6 + (i % 3) * 0.7}s` }}
            />
          ))}
        {NODES.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3.6"
            className="lg-node"
            style={{ animationDelay: `${0.8 + i * 0.04}s, ${(i * 0.53) % 3}s` }}
          />
        ))}
      </g>

      {/* "an" sits in the gap between the orbit line and the middle bar of the R */}
      <text x="212" y="183" textAnchor="middle" className="lg-text lg-an">
        an
      </text>
      <text x="336" y="268" textAnchor="middle" className="lg-text lg-ai">
        AI
      </text>
    </svg>
  )
}
