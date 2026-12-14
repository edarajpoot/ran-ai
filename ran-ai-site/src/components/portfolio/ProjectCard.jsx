import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import './ProjectCard.css'

/** Big cover, then a small label, the title and a short description. The whole card is a link. */
export default function ProjectCard({ project, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`

  return (
    <article className="work-card">
      <ProjectVisual project={project} />
      <div className="work-body">
        <p className="work-type">{project.type}</p>
        <Heading className="work-title">
          <Link to={`/portfolio/${project.slug}`} className="work-link">
            {project.title}
          </Link>
          <ArrowUpRight className="work-arrow" size={24} aria-hidden="true" />
        </Heading>
        <p className="work-summary">{project.summary}</p>
      </div>
    </article>
  )
}
