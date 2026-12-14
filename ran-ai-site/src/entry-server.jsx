// Used only at build time by scripts/prerender.js to turn each page into static
// HTML, so search engines and link previews see the full content.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export { company } from './content/site'
export { allPaths, getPageMeta } from './seo/pages'
export { pageHeadTags } from './seo/head'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
