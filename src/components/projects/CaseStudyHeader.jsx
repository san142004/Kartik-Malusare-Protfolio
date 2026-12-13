import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import ProjectArtwork from './ProjectArtwork.jsx'

function CaseStudyHeader({ project, number }) {
  const facts = [
    ['Date', project.date],
    ['Industry', project.industry],
    ['Platforms', project.platforms?.join(', ')],
    ['Category', project.category],
    ['Role', project.role],
    ['Duration', project.duration],
  ].filter(([, value]) => value)

  return (
    <header className="case-header">
      <Container>
        <Link to="/#projects" className="showcase-link case-header__back">
          <ArrowLeft size={17} aria-hidden="true" /> Back to Projects
        </Link>
        <div className="case-header__intro">
          <p className="journey-label case-header__meta">
            {number && <span>Project {number}</span>}
            {project.category && <span>{project.category}</span>}
            {project.isDemo && <span>Demo case study</span>}
          </p>
          <h1 id="case-title">{project.title}</h1>
          {project.shortDescription && <p className="case-header__description">{project.shortDescription}</p>}
        </div>
        {project.thumbnail && (
          <figure className="case-header__art">
            <ProjectArtwork project={project} priority />
            {project.isDemo && <figcaption className="journey-label">Illustrative project artwork</figcaption>}
          </figure>
        )}
        {!!facts.length && (
          <dl className="case-facts" aria-label="Project information">
            {facts.map(([label, value]) => (
              <div key={label}><dt className="journey-label">{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
      </Container>
    </header>
  )
}

export default CaseStudyHeader
