import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import '@fontsource-variable/inter'
import './styles/global.css'
import App from './App'

// The one-file preview build (npm run build:single) has no real page addresses,
// so it keeps the current page in memory instead of in the URL.
const Router = import.meta.env.MODE === 'single' ? MemoryRouter : BrowserRouter

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
)

// After `npm run build` each page arrives prerendered, so React attaches to the
// existing HTML. During `npm run dev` the root is empty and React renders fresh.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
