import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import PageMeta from './PageMeta'
import ScrollManager from './ScrollManager'
import ChatWidget from '../chat/ChatWidget'

/** Shared frame around every page: navbar, page content, footer. */
export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="page-glow" aria-hidden="true" />
      <PageMeta />
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}