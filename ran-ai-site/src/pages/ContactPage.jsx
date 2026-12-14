import PageHeader from '../components/ui/PageHeader'
import Contact from '../components/sections/Contact'
import Faq from '../components/ui/Faq'

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        highlight="great together."
        text="Tell us about your project. We'll reply within one business day with next steps and a rough estimate."
      />
      <Contact />
      <Faq />
    </>
  )
}
