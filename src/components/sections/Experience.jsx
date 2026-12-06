import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Badge from '../ui/Badge.jsx'
import { formatDuration } from '../../utils/experience.js'
import { experience } from '../../data/experience.js'


function Experience() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-experience-reveal]', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
    }, element)

    return () => context.revert()
  }, [])

  if (!experience.length) return null

  const entries = [...experience].sort((a, b) => {
    const aYear = Number.parseInt(a.startDate || '0', 10)
    const bYear = Number.parseInt(b.startDate || '0', 10)
    return bYear - aYear
  })

  return (
    <section
      ref={rootRef}
      id="experience"
      className="scroll-mt-20 bg-primary py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="experience-heading"
    >
      <Container>
        <div data-experience-reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="04 / PROFESSIONAL EXPERIENCE"
            title="My Professional Journey"
            description="A journey of learning, professional development, and marketing experience."
            theme="dark"
          />
        </div>

        <ol className="mt-10 border-l border-secondary/40 pl-5 sm:pl-8 lg:mt-14" aria-label="Professional experience timeline">
          {entries.map((item) => (
            <li key={item.id} data-experience-reveal className="relative pb-8 last:pb-0 sm:pb-10">
              <span
                className="absolute -left-[1.65rem] top-6 size-3 rounded-full border-2 border-primary bg-secondary sm:-left-[2.4rem]"
                aria-hidden="true"
              />
              <article className="rounded-md border border-white/10 bg-surface-dark p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-[170px_1fr]">
                  <p className="text-sm font-bold text-secondary">{formatDuration(item)}</p>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-xl font-bold text-white">{item.designation}</h3>
                      {item.isDemo && (
                        <span className="rounded-full border border-secondary/40 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
                          Demo
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-ivory">{item.company}</p>
                    {item.employmentType && (
                      <p className="mt-1 text-xs text-muted">{item.employmentType}</p>
                    )}
                    {item.description && <p className="mt-4 text-sm leading-6 text-muted">{item.description}</p>}

                    {item.responsibilities?.length > 0 && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                        {item.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    )}

                    {item.achievements?.length > 0 && (
                      <div className="mt-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-secondary">Achievements</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                          {item.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.skills?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2" aria-label="Related skills">
                        {item.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="border-secondary/40 text-secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default Experience
