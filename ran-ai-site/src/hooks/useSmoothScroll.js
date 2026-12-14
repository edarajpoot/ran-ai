import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis = null

/** Smooth, inertia-style scrolling. Skipped when the visitor prefers reduced motion. */
export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return undefined

    lenis = new Lenis({ duration: 1.15, anchors: { offset: -90 } })
    let frame
    const tick = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenis = null
    }
  }, [enabled])
}

/** Scrolls to an element or position, through Lenis when it is running. */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset: typeof target === 'number' ? 0 : -90 })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  } else {
    target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
  }
}
