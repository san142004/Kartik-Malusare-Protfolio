import { useRef } from 'react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Award, ArrowUpRight } from 'lucide-react'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import ExperienceGraphic from '../graphics/ExperienceGraphic.jsx'
import { formatDuration } from '../../utils/experience.js'
import { experience } from '../../data/experience.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import useScrollProgress from '../../hooks/useScrollProgress.js'

function animateJourney(timeline, select) {
  timeline
    .from(select('#experience-heading'), sectionMotion.heading, 0)
    .from(select('.journey-milestone'), { ...sectionMotion.item, stagger: { amount: 0.19 } }, 0.08)
  const skills = select('.journey-milestone .premium-badge')
  if (skills.length) timeline.from(skills, { ...sectionMotion.item, stagger: { amount: 0.18 } }, 0.16)
}

function TimelineCredential({ course }) {
  return (
    <div className="journey-tracks">
      <div className="journey-track-item">
        <div className="journey-track-item__head">
          <h4>{course.title}</h4>
          <Badge variant="outline" className="premium-badge--on-dark">{course.status}</Badge>
        </div>
        <p className="journey-track-item__description">{course.issuer} {course.type} · Instructor: {course.instructor} · {course.duration}</p>
        <p className="journey-track-item__description">{course.description}</p>
        <p className="journey-track-item__focus">Focus: {course.focus}</p>
        <a className="journey-credential-link" href={course.url} target="_blank" rel="noopener noreferrer">
          View Certificate <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

function Experience({ items = experience }) {
  const ref = useSectionTimeline(animateJourney, items.length > 0)
  const rail = useRef(null)
  const fill = useRef(null)
  useScrollProgress(rail, fill, 'top 85%', 'bottom 50%')
  if (!items.length) return null

  const entries = [...items].sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''))

  return (
    <section ref={ref} id="experience" className="professional-journey" aria-labelledby="experience-heading">
      <Container>
        <SectionHeading id="experience-heading" number="04" eyebrow="Practical experience"
          title="Experience & Learning" theme="dark"
          description="College event promotion and my ongoing studies in performance marketing." />

        <div className="journey-track" ref={rail}>
          <div className="journey-track__rail" aria-hidden="true"><span ref={fill} /></div>
          <ol role="list" aria-label="Professional experience timeline">
            {entries.map((item) => (
              <li className="journey-milestone" key={item.id} id={item.credential ? item.id : undefined} data-credential={item.credential ? true : undefined}>
                <span className="journey-milestone__marker" aria-hidden="true" />
                <div className="journey-milestone__date">
                  {item.startDate && <span className="journey-milestone__year" aria-hidden="true">{item.startDate.slice(0, 4)}</span>}
                  <p>{item.context || formatDuration(item)}</p>
                </div>
                <Card variant="spotlight" className="journey-milestone__card">
                  <div className="journey-milestone__lead">
                    <div>
                      {item.isDemo && <span className="journey-label">Demo role</span>}
                      <h3>{item.designation}</h3>
                      {item.company && <p className="journey-milestone__company">{item.company}</p>}
                      {item.employmentType && item.employmentType !== (item.isDemo ? 'Demo role' : '') &&
                        <p className="journey-label">{item.employmentType}</p>}
                    </div>
                    {item.credential
                      ? <Award className="shrink-0 text-luminous" size={24} aria-hidden="true" />
                      : <ExperienceGraphic name={item.graphic} />}
                  </div>
                  {item.description && <p className="journey-milestone__description">{item.description}</p>}
                  {!!item.responsibilities?.length && (
                    <ul className="journey-milestone__points">
                      {item.responsibilities.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  )}
                  {item.credential && <TimelineCredential course={item.credential} />}
                  {!!item.tracks?.length && (
                    <ul className="journey-tracks" aria-label="Learning tracks">
                      {item.tracks.map((track) => (
                        <li className="journey-track-item" key={track.id}>
                          <div className="journey-track-item__head">
                            <h4>{track.title}</h4>
                            {track.level && <Badge variant="outline" className="premium-badge--on-dark">{track.level}</Badge>}
                          </div>
                          {track.description && <p className="journey-track-item__description">{track.description}</p>}
                          {track.focus && <p className="journey-track-item__focus">Focus: {track.focus}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                  {!item.isDemo && !!item.achievements?.length && (
                    <div className="mt-4">
                      <p className="journey-label">Achievements</p>
                      <ul className="journey-milestone__points">
                        {item.achievements.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  )}
                  {!!item.skills?.length && (
                    <div className="journey-milestone__skills" aria-label="Related skills">
                      {item.skills.map((skill) => <Badge key={skill} variant="outline" className="premium-badge--on-dark">{skill}</Badge>)}
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export default Experience
