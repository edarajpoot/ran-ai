import Hero from '../components/hero/Hero'
import ServicesPreview from '../components/sections/ServicesPreview'
import FeaturedWork from '../components/sections/FeaturedWork'
import Process from '../components/sections/Process'
import Testimonials from '../components/sections/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import { show } from '../content/site'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedWork />
      <Process />
      {show.testimonials && <Testimonials />}
      <CtaBand />
    </>
  )
}
