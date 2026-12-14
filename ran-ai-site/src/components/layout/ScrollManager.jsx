import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { scrollToTarget } from '../../hooks/useSmoothScroll'

/**
 * On every page change: jump to the top, or to the #section in the address
 * (e.g. /services#ai-solutions). Also moves keyboard focus to the new page.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait a frame so the new page is in the DOM
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => {
        const element = document.getElementById(id)
        if (element) scrollToTarget(element)
      })
      return
    }
    scrollToTarget(0, { immediate: true })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])

  return null
}
