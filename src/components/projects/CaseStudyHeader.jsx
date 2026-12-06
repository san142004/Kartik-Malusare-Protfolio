import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import Badge from '../ui/Badge.jsx'

function CaseStudyHeader({ project }) {
  return (
    <header className="bg-primary py-14 text-white sm:py-20">
      <Container>
        <Link
          to="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Projects
        </Link>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="teal">{project.category}</Badge>
              {project.isDemo && <span className="text-xs font-bold uppercase tracking-wider text-muted">Demo case study</span>}
            </div>
            <h1 data-case-reveal className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-5xl">{project.title}</h1>
            {project.shortDescription && <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.shortDescription}</p>}
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-md border border-white/10 bg-surface-dark p-5">
            {project.industry && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted">Industry</dt>
                <dd className="mt-2 text-sm font-semibold text-ivory">{project.industry}</dd>
              </div>
            )}
            {project.platforms?.length > 0 && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted">Platforms</dt>
                <dd className="mt-2 text-sm font-semibold text-ivory">{project.platforms.join(', ')}</dd>
              </div>
            )}
          </dl>
        </div>
      </Container>
    </header>
  )
}

export default CaseStudyHeader
