import { BookOpen } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { AcademicGraphic } from '../graphics/ClosingGraphics.jsx'
import { education } from '../../data/education.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'

function animateEducation(timeline, select) {
  timeline
    .from(select('.section-heading__title'), sectionMotion.heading, 0)
    .from(select('.closing-rule'), { scaleX: 0, duration: 0.48 }, 0.08)
    .from(select('.academic-entry__number'), { ...sectionMotion.item, stagger: { amount: 0.16 } }, 0.14)
    .from(select('.academic-entry__copy'), { ...sectionMotion.item, stagger: { amount: 0.16 } }, 0.17)
    .from(select('[data-closing-art]'), { opacity: 0, scale: 0.96, duration: 0.4 }, 0.2)
}

export default function Education({ items = education }) {
  const ref = useSectionTimeline(animateEducation, items.length > 0)
  if (!items.length) return null

  return (
    <section ref={ref} id="education" className="academic-section" aria-labelledby="education-heading">
      <Container>
        <div className="closing-section-intro">
          <SectionHeading id="education-heading" number="06" eyebrow="Academic foundation"
            title="Academic Background" description="My education in Maharashtra, from school through my marketing degree." />
          <AcademicGraphic />
        </div>
        <div className="closing-rule" aria-hidden="true" />
        <ol className="academic-section__list" role="list">
          {items.map((item, index) => {
            const dates = [item.startDate, item.endDate].filter(Boolean).join(' — ')
            return (
              <li key={item.id} className="academic-entry">
                <span className="academic-entry__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="academic-entry__copy">
                  <div className="academic-entry__meta closing-label">
                    {item.institution && <span>{item.institution}</span>}
                    {item.isDemo && <span>Demo</span>}
                  </div>
                  <h3>{item.qualification}</h3>
                  {(dates || item.passingYear) && (
                    <p className="academic-entry__dates">{dates}{dates && item.passingYear && ' · '}{item.passingYear && `Passing year ${item.passingYear}`}</p>
                  )}
                  {item.specialization && <p>{item.specialization}</p>}
                  {item.description && <p>{item.description}</p>}
                  {!!item.coursework?.length && <ul>{item.coursework.map((course) => <li key={course}>{course}</li>)}</ul>}
                </div>
                <PremiumIcon icon={BookOpen} tone="quiet" className="academic-entry__icon" size="lg" />
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
