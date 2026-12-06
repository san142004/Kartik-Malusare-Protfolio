import { projects } from '../../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

function RelatedProjects({ current }) {
  const matching = projects.filter((project) => project.id !== current.id && project.category === current.category)
  const others = projects.filter((project) => project.id !== current.id && project.category !== current.category)
  const related = [...matching, ...others].slice(0, 2)
  if (!related.length) return null

  return (
    <section className="bg-primary py-16 text-white sm:py-20" aria-labelledby="related-heading">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <h2 id="related-heading" className="font-heading text-3xl font-bold">Related Projects</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {related.map((project) => <ProjectCard key={project.id} project={project} related />)}
        </div>
      </div>
    </section>
  )
}

export default RelatedProjects
