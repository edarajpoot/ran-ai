import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

// '120+' → ['120+', '', '120', '+'];  '24/7' → null (not a plain number)
const splitNumber = (value) => /^(\D*)(\d+)(\D*)$/.exec(value)

/**
 * Counts a number up from 0 the first time it scrolls into view.
 * Keeps any text around the number: '120+' counts to 120 and keeps the '+'.
 * Values that aren't a plain number (like '24/7') are shown as they are.
 */
export default function CountUp({ value, duration = 1.6, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = usePrefersReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const parts = splitNumber(value)
    if (!parts || !inView || reduceMotion) return undefined
    const controls = animate(0, Number(parts[2]), {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value, duration, delay])

  const parts = splitNumber(value)
  const shown = parts && !reduceMotion ? `${parts[1]}${count}${parts[3]}` : value

  return <span ref={ref}>{shown}</span>
}
