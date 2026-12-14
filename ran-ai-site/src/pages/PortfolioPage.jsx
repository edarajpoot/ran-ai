import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import ProjectCard from '../components/portfolio/ProjectCard'
import Reveal from '../components/ui/Reveal'
import CtaBand from '../components/ui/CtaBand'
import { categories, projects } from '../content/projects'
import './PortfolioPage.css'

export default function PortfolioPage() {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category)

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Work that delivers"
        highlight="real results."
        text="A selection of AI, web and mobile products we have designed and built — and what they achieved for our clients."
      />

      <section className="section portfolio" aria-label="Projects">
        <div className="filters" role="group" aria-label="Filter projects by type">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className={name === category ? 'filter is-active' : 'filter'}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <p className="visually-hidden" role="status">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        <ul className="grid-3" role="list">
          {visible.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} headingLevel={2} />
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
