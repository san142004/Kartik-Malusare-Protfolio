import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { GraduationCap, CalendarDays } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { education } from '../../data/education.js'


function Education() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.from('[data-education-reveal]', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
    }, element)
    return () => context.revert()
  }, [])

  if (!education.length) return null

  return (
    <section
      ref={rootRef}
      id="education"
      className="scroll-mt-20 bg-surface-light py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="education-heading"
    >
      <Container>
        <div data-education-reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="07 / EDUCATION"
            title="Academic Background"
            description="Academic foundations and professional learning."
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.id} data-education-reveal className="rounded-md border border-border-light bg-white p-5 sm:p-6">
              <GraduationCap size={24} className="text-accent-dark" aria-hidden="true" />
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-xl font-bold text-primary">{item.qualification}</h3>
                {item.isDemo && <span className="text-[10px] font-bold uppercase tracking-wider text-accent-dark">Demo</span>}
              </div>
              <p className="mt-2 text-sm font-semibold text-accent-dark">{item.institution}</p>
              {(item.startDate || item.endDate || item.passingYear) && (
                <p className="mt-4 inline-flex items-center gap-2 text-xs text-body-dark">
                  <CalendarDays size={15} aria-hidden="true" />
                  {[item.startDate, item.endDate, item.passingYear].filter(Boolean).join(' — ') || 'Details pending'}
                </p>
              )}
              {item.specialization && <p className="mt-4 text-sm text-body-dark">{item.specialization}</p>}
              {item.description && <p className="mt-4 text-sm leading-6 text-body-dark">{item.description}</p>}
              {item.coursework?.length > 0 && (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-body-dark">
                  {item.coursework.map((course) => <li key={course}>{course}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Education
