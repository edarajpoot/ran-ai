import { useSyncExternalStore } from 'react'

const MOBILE_MAX = 900
const SERVER_WIDTH = 1440
const SERVER_HEIGHT = 900

function subscribe(onChange) {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

const getWidth = () => window.innerWidth
const getHeight = () => window.innerHeight
const getServerWidth = () => SERVER_WIDTH
const getServerHeight = () => SERVER_HEIGHT

/**
 * Current viewport size and whether it is a phone-sized screen.
 * Uses a fixed width while prerendering, then the real width in the browser.
 */
export function useViewport() {
  const width = useSyncExternalStore(subscribe, getWidth, getServerWidth)
  const height = useSyncExternalStore(subscribe, getHeight, getServerHeight)
  return { width, height, mobile: width < MOBILE_MAX }
}
