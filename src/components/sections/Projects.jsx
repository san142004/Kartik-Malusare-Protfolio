import { useLayoutEffect, useState } from 'react'
import { ScrollTrigger } from '../../utils/gsap.js'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProjectFilter from '../projects/ProjectFilter.jsx'
import ProjectCard from '../projects/ProjectCard.jsx'
import { projects } from '../../data/projects.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import { motion } from '../../utils/animationConfig.js'

const all = 'All Projects'

function animateShowcase(timeline, select) {
  timeline.from(select('.section-heading__title'), sectionMotion.heading, 0)
  const art = select('[data-showcase-art]')
  if (art.length) timeline.fromTo(art, { clipPath: 'inset(0 0 10% 0)' },
    { clipPath: 'inset(0 0 0% 0)', duration: motion.duration.image, stagger: { amount: 0.14 } }, 0.05)
}

function Projects({ items = projects }) {
  const ref = useSectionTimeline(animateShowcase, items.length > 0)
  const [selected, setSelected] = useState(all)
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [selected])
  if (!items.length) return null

  const categories = [...new Set([all, ...items.map(({ category }) => category).filter(Boolean)])]
  const entries = items.map((project, index) => ({ project, number: String(index + 1).padStart(2, '0') }))
  const filtered = selected === all ? entries : entries.filter(({ project }) => project.category === selected)
  const featured = filtered.find(({ project }) => project.featured)?.project.id

  return (
    <section ref={ref} id="projects" className="project-showcase" aria-labelledby="projects-heading">
      <Container>
        <SectionHeading id="projects-heading" number="05" eyebrow="Selected work" title="Featured Campaign Work" theme="dark"
          description="Two webinar campaigns with different ways of measuring results." />
        <ProjectFilter categories={categories} selected={selected} onSelect={setSelected} resultCount={filtered.length} />

        {filtered.length ? (
          <div className="project-showcase__grid" key={selected}>
            {filtered.map(({ project, number }) => (
              <ProjectCard key={project.id} project={project} number={number}
                variant={project.id === featured ? 'featured' : project.layout ?? 'editorial'} />
            ))}
          </div>
        ) : <p className="showcase-empty">No projects are available for this category.</p>}
      </Container>
    </section>
  )
}

export default Projects
