import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import ProjectPage from './pages/ProjectPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import IndustriesPage from './pages/IndustriesPage'
import LaunchpadPage from './pages/LaunchpadPage'

export default function App() {
  const reduceMotion = usePrefersReducedMotion()
  useSmoothScroll(!reduceMotion)

  return (
    // LazyMotion loads only the animation features this site uses (smaller bundle)
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="portfolio/:slug" element={<ProjectPage />} />
            <Route path="industries" element={<IndustriesPage />} />
            <Route path="startup-launchpad" element={<LaunchpadPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </MotionConfig>
    </LazyMotion>
  )
}