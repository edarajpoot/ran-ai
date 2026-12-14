import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import ProjectCard from '../portfolio/ProjectCard'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'
import { projects } from '../../content/projects'

/** Home page: the first three projects, with a link to the full portfolio. */
export default function FeaturedWork() {
  return (
    <section className="section" aria-labelledby="work-title">
      <SectionHead id="work-title" eyebrow="Selected work" title="Products we've" highlight="launched." />
      <ul className="grid-3" role="list">
        {projects.slice(0, 3).map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
      <div className="section-action">
        <Link to="/portfolio" className="btn btn-ghost">
          View full portfolio <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
