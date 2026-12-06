import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import CertificateCard from '../ui/CertificateCard.jsx'
import { certifications } from '../../data/certifications.js'


function Certifications() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.from('[data-certificate-reveal]', {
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

  if (!certifications.length) return null

  return (
    <section
      ref={rootRef}
      id="certifications"
      className="scroll-mt-20 bg-ivory py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="certifications-heading"
    >
      <Container>
        <div data-certificate-reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="06 / CERTIFICATIONS"
            title="Certifications & Achievements"
            description="Continuous learning and professional development."
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate) => (
            <div key={certificate.id} data-certificate-reveal>
              <CertificateCard certificate={certificate} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Certifications
