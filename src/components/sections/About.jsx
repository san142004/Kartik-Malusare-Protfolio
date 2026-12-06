import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { BarChart3, BrainCircuit, Sparkles } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { profile } from '../../data/profile.js'

const focusIcons = [BarChart3, BrainCircuit, Sparkles]

function About() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        opacity: 0,
        y: 14,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 78%',
          once: true,
        },
      })
    }, element)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      id="about"
      className="scroll-mt-20 bg-ivory py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="about-heading"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {profile.aboutImage && (
            <div data-about-reveal className="relative max-w-md">
              <div className="absolute -bottom-4 -left-4 h-full w-full border-b-2 border-l-2 border-secondary/70" aria-hidden="true" />
              <img
                src={profile.aboutImage}
                alt={profile.aboutImageAlt}
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="relative aspect-[4/5] w-full rounded-md border border-border-light object-cover"
              />
            </div>
          )}

          <div>
            <div data-about-reveal>
              <SectionHeading
                id="about-heading"
                eyebrow="01 — ABOUT ME"
                title={profile.aboutHeading}
                description={profile.isDemo ? 'Development demo profile' : undefined}
              />
            </div>

            <div data-about-reveal className="mt-7 space-y-5 text-base leading-7 text-body-dark">
              {profile.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3" data-about-reveal>
              {profile.focusPoints.map((point, index) => {
                const Icon = focusIcons[index] || Sparkles
                return (
                  <article key={point.title} className="border-t-2 border-secondary pt-4">
                    <Icon size={20} className="mb-3 text-accent-dark" aria-hidden="true" />
                    <h3 className="font-heading text-base font-bold text-primary">{point.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-body-dark">{point.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
