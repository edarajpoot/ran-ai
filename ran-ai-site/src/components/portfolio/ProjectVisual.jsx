/** A project's cover image, or a coloured block with its name until an image is added. */
export default function ProjectVisual({ project, large = false }) {
  const className = large ? 'work-cover work-cover-lg' : 'work-cover'

  if (!project.image) {
    return (
      <div className={`${className} work-cover-empty`} style={{ background: project.gradient }} aria-hidden="true">
        <span>{project.title}</span>
      </div>
    )
  }

  return (
    <div className={className}>
      <img
        src={project.image}
        alt={`${project.title} screens`}
        loading={large ? 'eager' : 'lazy'}
        width="1600"
        height="1040"
      />
    </div>
  )
}
