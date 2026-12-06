import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, Download } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import Button from '../ui/Button.jsx'
import { profile } from '../../data/profile.js'
import AnimatedBackground from '../animations/AnimatedBackground.jsx'
import { motion } from '../../utils/animationConfig.js'

function Hero() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        opacity: 0,
        y: 16,
        duration: motion.duration.reveal,
        stagger: 0.08,
        ease: motion.ease,
      })
    }, element)

    return () => context.revert()
  }, [])

  const resumeAvailable =
    typeof profile.resumePath === 'string' &&
    profile.resumePath.length > 0 &&
    profile.resumePath.startsWith('/')

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative isolate scroll-mt-20 overflow-hidden bg-primary text-white"
      aria-labelledby="hero-heading"
    >
      <AnimatedBackground />

      <Container>
        <div className="grid min-h-[calc(100vh-4.5rem)] items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            {profile.isDemo && (
              <p data-hero-reveal className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                Development demo
              </p>
            )}
            <p data-hero-reveal className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
              {profile.eyebrow}
            </p>
            <h1
              id="hero-heading"
              data-hero-reveal
              className="font-heading text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              {profile.heroHeadline}
            </h1>
            <p data-hero-reveal className="mt-5 font-heading text-xl font-semibold text-ivory sm:text-2xl">
              {profile.designation}
            </p>
            <p data-hero-reveal className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              {profile.headline}
            </p>

            <div data-hero-reveal className="mt-8 flex flex-wrap gap-3">
              <Button
                href="#projects"
                variant="primary"
                leadingIcon={<ArrowDown size={18} aria-hidden="true" />}
              >
                Explore My Work
              </Button>
              {resumeAvailable && (
                <Button
                  href={profile.resumePath}
                  download
                  variant="outline"
                  leadingIcon={<Download size={18} aria-hidden="true" />}
                  className="border-secondary text-secondary hover:text-primary"
                >
                  Download CV
                </Button>
              )}
            </div>

            {Object.keys(profile.socialLinks).length > 0 && (
              <div data-hero-reveal className="mt-8 text-white">
                <SocialLinks links={profile.socialLinks} />
              </div>
            )}

            <div data-hero-reveal className="mt-9 flex flex-wrap gap-2" aria-label="Specializations">
              {['Meta Ads', 'Google Ads', 'Performance Marketing'].map((item) => (
                <span
                  key={item}
                  className="border-l-2 border-secondary pl-3 text-sm font-semibold text-ivory"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div data-hero-reveal className="relative mx-auto w-full max-w-[470px] lg:mr-0">
            <div className="absolute -inset-3 -z-10 rounded-md border border-secondary/35" aria-hidden="true" />
            <div className="overflow-hidden rounded-md border border-white/10 bg-surface-dark">
              <img
                src={profile.profileImage}
                alt={profile.profileImageAlt}
                width="640"
                height="640"
                fetchPriority="high"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
