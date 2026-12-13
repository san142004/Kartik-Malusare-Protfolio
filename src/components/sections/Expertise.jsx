import { Target, Megaphone, Search, MousePointerClick, Users, ChartNoAxesCombined, FlaskConical, ChartLine } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import Card from '../ui/Card.jsx'
import ExpertiseGraphic from '../graphics/ExpertiseGraphic.jsx'
import { expertise } from '../../data/expertise.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import { motion } from '../../utils/animationConfig.js'

const icons = new Map([
  ['target', Target], ['megaphone', Megaphone], ['search', Search], ['mousePointer', MousePointerClick],
  ['users', Users], ['chart', ChartNoAxesCombined], ['flask', FlaskConical], ['lineChart', ChartLine],
])

function animateExpertise(timeline, select) {
  timeline
    .from(select('.expertise-card .premium-icon'), { rotationY: -80, scale: 0.7, stagger: 0.08 }, 0.12)
    .from(select('.section-heading__title'), sectionMotion.heading, 0)
    .from(select('.expertise-card'), { ...sectionMotion.item, stagger: { amount: 0.24 } }, 0.08)
    .from(select('[data-art-ink]'), { opacity: 0, y: 4, duration: motion.duration.menu, stagger: { amount: 0.25 } }, 0.16)
    .fromTo(select('[data-art-trace]'), { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: motion.duration.reveal }, 0.14)
}

function Expertise({ items = expertise }) {
  const ref = useSectionTimeline(animateExpertise, items.length > 0)
  if (!items.length) return null

  return (
    <section ref={ref} id="expertise" className="expertise-bento" aria-labelledby="expertise-heading">
      <Container>
        <SectionHeading id="expertise-heading" number="02" eyebrow="Digital expertise"
          title="Areas of Expertise" theme="dark" layout="split"
          description="Skills I’m developing through campaign analysis, research and practical learning." />

        <div className="expertise-bento__grid">
          {items.map((item) => (
            <Card key={item.id} variant="spotlight" data-depth className="expertise-card" data-layout={item.layout}>
              <div className="expertise-card__copy">
                <PremiumIcon icon={icons.get(item.icon) ?? Target} size="sm" tone="dark" iconSize={17} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.isDemo && <span className="sr-only">Demo expertise category</span>}
              </div>
              <ExpertiseGraphic graphic={item.graphic} />
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Expertise
