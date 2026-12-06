import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'

function ProjectCard({ project, related = false }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="group overflow-hidden rounded-md border border-white/10 bg-surface-dark">
      <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-primary">
        {project.thumbnail && !imageFailed ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt || ''}
            width="960"
            height="600"
            loading={related ? 'eager' : 'lazy'}
            onError={() => setImageFailed(true)}
            className="project-thumbnail h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm font-bold text-muted" role="img" aria-label="Project thumbnail unavailable">
            Project thumbnail unavailable
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="teal">{project.category}</Badge>
          {project.isDemo && (
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Demo project</span>
          )}
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold leading-tight text-ivory">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{project.shortDescription}</p>
        {project.platforms?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.platforms.map((platform) => (
              <span key={platform} className="text-xs text-secondary">{platform}</span>
            ))}
          </div>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
        >
          View Case Study
          <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

export default ProjectCard
