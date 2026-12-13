import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../ui/Card.jsx'
import PerformancePanel from './PerformancePanel.jsx'
import ProjectArtwork from './ProjectArtwork.jsx'
import useMagneticInteraction from '../../hooks/useMagneticInteraction.js'

function ProjectCard({ project, variant = 'editorial', number, related = false }) {
  const layout = related ? 'related' : variant
  const context = layout === 'related' || layout === 'next'
  const magneticArrow = useMagneticInteraction()

  return (
    <Card variant="spotlight" className="showcase-card" data-layout={layout}>
      {project.reportedResults && !context
        ? <PerformancePanel project={project} />
        : <ProjectArtwork project={project} />}
      <div className="showcase-card__copy">
        <p className="showcase-card__meta journey-label">
          {number && <span>{number}</span>}
          {project.category && <span>{project.category}</span>}
          {project.date && <span>{project.date}</span>}
          {project.isDemo && <span>Demo project</span>}
        </p>
        <h3>{project.title}</h3>
        {!context && project.shortDescription && <p className="showcase-card__description">{project.shortDescription}</p>}
        {!context && !!project.platforms?.length && (
          <ul className="showcase-card__platforms" aria-label="Platforms">
            {project.platforms.map((platform) => <li key={platform}>{platform}</li>)}
          </ul>
        )}
        <Link to={`/projects/${project.slug}`} aria-label={`View Case Study: ${project.title}`} className="showcase-link">
          View Case Study
          <span ref={magneticArrow} className="showcase-link__icon" data-magnetic aria-hidden="true">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </Card>
  )
}

export default ProjectCard
