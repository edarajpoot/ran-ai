import { useSyncExternalStore } from 'react'

// The theme lives on <html data-theme="dark|light">. index.html sets it before
// the page appears (from the visitor's saved choice), so there is no flash.
const STORAGE_KEY = 'theme'
const listeners = new Set()

function subscribe(onChange) {
  listeners.add(onChange)
  return () => listeners.delete(onChange)
}

const getTheme = () => document.documentElement.dataset.theme || 'dark'
const getServerTheme = () => 'dark'

function setTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#dfe4ee' : '#050816')
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // storage can be blocked (private mode): the theme still changes for this visit
  }
  listeners.forEach((listener) => listener())
}

/** Current theme ('dark' or 'light') and a function to flip it. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme)
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')
  return { theme, toggleTheme }
}