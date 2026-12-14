import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getPageMeta } from '../../seo/pages'

function setTag(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

/**
 * Keeps the browser tab title and the page's meta tags up to date when
 * moving between pages. (The first page load already has them from the build.)
 */
export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getPageMeta(pathname)
    document.title = meta.title
    setTag('meta[name="description"]', 'content', meta.description)
    setTag('link[rel="canonical"]', 'href', meta.url)
    setTag('meta[property="og:title"]', 'content', meta.title)
    setTag('meta[property="og:description"]', 'content', meta.description)
    setTag('meta[property="og:url"]', 'content', meta.url)
  }, [pathname])

  return null
}
