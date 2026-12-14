import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'

export default function NotFoundPage() {
  return (
    <PageHeader
      eyebrow="Error 404"
      title="This page"
      highlight="doesn't exist."
      text="The link may be broken or the page may have moved."
    >
      <div className="button-row">
        <Link to="/" className="btn">
          Back to home <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/contact" className="btn btn-ghost">
          Contact us
        </Link>
      </div>
    </PageHeader>
  )
}
