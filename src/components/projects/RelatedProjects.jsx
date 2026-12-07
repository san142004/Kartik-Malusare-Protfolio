import { projects } from '../../data/projects.js'
import Container from '../ui/Container.jsx'
import ProjectCard from './ProjectCard.jsx'

function RelatedProjects({ current, items = projects }) {
  const alternatives = items.filter(({ id }) => id !== current.id)
  const related = [
    ...alternatives.filter(({ category }) => category === current.category),
    ...alternatives.filter(({ category }) => category !== current.category),
  ].slice(0, 2)
  if (!related.length) return null

  return (
    <section className="case-related" aria-labelledby="related-heading">
      <Container>
        <h2 id="related-heading">Next Project</h2>
        <div className="case-related__grid">
          {related.map((project, index) => (
            <ProjectCard key={project.id} project={project}
              number={String(items.indexOf(project) + 1).padStart(2, '0')} variant={index === 0 ? 'next' : 'related'} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default RelatedProjects
