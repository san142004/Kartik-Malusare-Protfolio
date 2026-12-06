import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProjectFilter from '../projects/ProjectFilter.jsx'
import ProjectCard from '../projects/ProjectCard.jsx'
import { projects } from '../../data/projects.js'


function Projects() {
  const rootRef = useRef(null)
  const [selected, setSelected] = useState('All Projects')

  const categories = useMemo(() => {
    const available = projects.map((project) => project.category).filter(Boolean)
    return ['All Projects', ...new Set(available)]
  }, [])

  const filtered = selected === 'All Projects'
    ? projects
    : projects.filter((project) => project.category === selected)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-project-reveal]', {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
    }, element)

    return () => context.revert()
  }, [])

  if (!projects.length) return null

  return (
    <section
      ref={rootRef}
      id="projects"
      className="scroll-mt-20 bg-primary py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="projects-heading"
    >
      <Container>
        <div data-project-reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="05 / SELECTED WORK"
            title="Featured Projects"
            description="Exploring the intersection of marketing strategy, creativity, and performance."
            theme="dark"
          />
        </div>

        <div className="mt-8" data-project-reveal>
          <ProjectFilter categories={categories} selected={selected} onSelect={setSelected} resultCount={filtered.length} />
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filtered.map((project) => (
              <div key={project.id} data-project-reveal>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-md border border-white/10 p-6 text-muted">No projects are available for this category.</p>
        )}
      </Container>
    </section>
  )
}

export default Projects
