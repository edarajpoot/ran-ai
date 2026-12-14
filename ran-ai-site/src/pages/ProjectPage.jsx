import { Link, useParams } from 'react-router'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import ProjectVisual from '../components/portfolio/ProjectVisual'
import Pill from '../components/ui/Pill'
import Reveal from '../components/ui/Reveal'
import CtaBand from '../components/ui/CtaBand'
import NotFoundPage from './NotFoundPage'
import { findProject, projects } from '../content/projects'
import './ProjectPage.css'

const EASE = [0.22, 1, 0.36, 1]

export default function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  if (!project) return <NotFoundPage />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]

  // only the details this project has filled in
  const facts = [
    { label: 'Client', value: project.client },
    { label: 'Year', value: project.year },
    { label: 'Services', value: project.services?.join(', ') },
    { label: 'Tools', value: project.tags?.join(', ') },
  ].filter((fact) => fact.value)
  const hasStory = project.challenge || project.solution

  return (
    <article>
      <header className="case-header">
        <m.div
          className="case-header-inner"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Link to="/portfolio" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <Pill>{project.type}</Pill>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Visit live product <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </m.div>
      </header>

      <div className="section case-body">
        <Reveal>
          <ProjectVisual project={project} large />
        </Reveal>

        {facts.length > 0 && (
          <Reveal as="dl" className="case-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        )}

        {hasStory && (
          <div className="case-story">
            {project.challenge && (
              <Reveal as="section" aria-labelledby="challenge-title">
                <h2 id="challenge-title">The challenge</h2>
                <p>{project.challenge}</p>
              </Reveal>
            )}
            {project.solution && (
              <Reveal as="section" aria-labelledby="solution-title" delay={0.1}>
                <h2 id="solution-title">Our solution</h2>
                <p>{project.solution}</p>
              </Reveal>
            )}
          </div>
        )}

        {project.results?.length > 0 && (
          <Reveal as="section" className="card case-results" aria-labelledby="results-title">
            <h2 id="results-title">The results</h2>
            <dl>
              {project.results.map((result) => (
                <div key={result.label}>
                  <dt>{result.label}</dt>
                  <dd className="grad">{result.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {next !== project && (
          <Link to={`/portfolio/${next.slug}`} className="next-project">
            <span>Next project</span>
            <strong>
              {next.title} <ArrowRight aria-hidden="true" />
            </strong>
          </Link>
        )}
      </div>

      <CtaBand />
    </article>
  )
}
