import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import CertificateCard from '../ui/CertificateCard.jsx'
import { CredentialGraphic } from '../graphics/ClosingGraphics.jsx'
import { certifications } from '../../data/certifications.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'

function animateCredentials(timeline, select) {
  timeline
    .from(select('.section-heading__title'), sectionMotion.heading, 0)
    .from(select('[data-closing-art]'), { opacity: 0, y: 8, duration: 0.45 }, 0.08)
    .from(select('.closing-rule'), { scaleX: 0, duration: 0.45 }, 0.06)
    .from(select('.credential-card'), { ...sectionMotion.item, stagger: { amount: 0.23 } }, 0.12)
    .fromTo(select('[data-credential-image]'), { clipPath: 'inset(0 0 9% 0)' },
      { clipPath: 'inset(0 0 0% 0)', duration: 0.55 }, 0.12)
}

export default function Certifications({ items = certifications }) {
  const ref = useSectionTimeline(animateCredentials, items.length > 0)
  if (!items.length) return null

  return (
    <section ref={ref} id="certifications" className="credential-gallery" aria-labelledby="certifications-heading">
      <Container>
        <div className="closing-section-intro">
          <SectionHeading id="certifications-heading" number="06" eyebrow="Professional credentials"
            title="Certifications & Achievements" description="Continuous learning and professional development." />
          <CredentialGraphic />
        </div>
        <div className="closing-rule" aria-hidden="true" />
        <div className="credential-gallery__grid">
          {items.map((certificate, index) => <CertificateCard key={certificate.id} certificate={certificate} featured={index === 0} />)}
        </div>
      </Container>
    </section>
  )
}
