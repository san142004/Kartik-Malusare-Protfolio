import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'
import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Download, ScanSearch, Target, TrendingUp } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import useMagneticInteraction from '../../hooks/useMagneticInteraction.js'
import Button from '../ui/Button.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { profile } from '../../data/profile.js'
import AnimatedBackground from '../animations/AnimatedBackground.jsx'
import HeroPortrait from '../hero/HeroPortrait.jsx'
import useSectionSpotlight from '../../hooks/useSectionSpotlight.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { gsap } from '../../utils/gsap.js'
import { motion } from '../../utils/animationConfig.js'

const specializationIcons = [Target, ScanSearch, TrendingUp]

function Hero({ content = profile }) {
  const rootRef = useRef(null)
  const projectLink = useMagneticInteraction()
  const resumeLink = useMagneticInteraction()
  const reducedMotion = useReducedMotion()
  useSectionSpotlight(rootRef, reducedMotion)

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const context = gsap.context(() => {}, rootRef)
    try {
      context.add(() => {
        gsap.timeline({ defaults: { ease: motion.easeStrong, clearProps: 'all' } })
          .from('[data-hero-light]', { opacity: 0.5, duration: motion.duration.atmosphere }, 0)
          .from('[data-hero-intro]', { opacity: 0, y: 8, duration: motion.duration.menu, stagger: motion.stagger }, 0)
          .from('[data-hero-title]', { y: 12, duration: motion.duration.reveal }, 0.05)
          .from('[data-hero-description]', { opacity: 0, y: 10, duration: motion.duration.menu, stagger: motion.stagger }, 0.13)
          .fromTo('[data-hero-frame]',
            { clipPath: 'inset(5% 0 4% 0 round 48% 48% 4px 4px / 36% 36% 4px 4px)' },
            { clipPath: 'inset(0% 0 0% 0 round 48% 48% 4px 4px / 36% 36% 4px 4px)', duration: motion.duration.image },
            0.04,
          )
          .from('[data-hero-orbit]', { opacity: 0, scale: 0.97, duration: motion.duration.atmosphere }, 0.14)
          .from('[data-hero-detail]', { opacity: 0, y: 5, duration: motion.duration.menu, stagger: motion.stagger }, 0.27)
          .from('[data-hero-scroll-arrow]', { y: -4, duration: motion.duration.menu }, 0.35)
      })
    } catch {
      context.revert()
    }

    return () => context.revert()
  }, [reducedMotion])

  const resumeAvailable = isLocalPdfPath(content.resumePath)
  const accent = content.heroHeadlineAccent
  const hasAccent = accent && content.heroHeadline.endsWith(' ' + accent)

  return (
    <section ref={rootRef} id="home" className="cinematic-hero" aria-labelledby="hero-heading">
      <AnimatedBackground />

      <Container className="cinematic-hero__layout">
        <div className="cinematic-hero__copy">
          <p data-hero-intro className="cinematic-hero__eyebrow type-mono-label">{content.eyebrow}</p>
          <p data-hero-intro className="cinematic-hero__name">
            {content.name}
            {content.isDemo && <span className="type-mono-label">Development demo</span>}
          </p>

          <h1 id="hero-heading" data-hero-title className="cinematic-hero__title">
            {hasAccent ? (
              <>{content.heroHeadline.slice(0, -accent.length)}<span>{accent}</span></>
            ) : content.heroHeadline}
          </h1>
          <p data-hero-description className="cinematic-hero__designation">{content.designation}</p>
          <p data-hero-description className="cinematic-hero__description">{content.headline}</p>

          <div className="cinematic-hero__actions">
            <Button ref={projectLink} data-magnetic href="#projects" trailingIcon={<ArrowUpRight size={18} aria-hidden="true" />}>
              Explore My Work
            </Button>
            <Button href="#about" variant="outline" className="button--on-dark">
              About Me
            </Button>
            {resumeAvailable && (
              <Button ref={resumeLink} data-magnetic href={publicAssetUrl(content.resumePath)} download variant="outline" className="button--on-dark"
                leadingIcon={<Download size={18} aria-hidden="true" />}>
                Download CV
              </Button>
            )}
          </div>
          {Object.keys(content.socialLinks ?? {}).length > 0 && <SocialLinks links={content.socialLinks} />}
        </div>

        <HeroPortrait content={content} />

        <div className="cinematic-hero__footer">
          <ul className="cinematic-hero__specializations type-mono-label" aria-label="Specializations">
            {content.heroSpecializations.map((item, index) => (
              <li key={item} data-hero-detail>
                <PremiumIcon icon={specializationIcons[index]} tone="quiet" iconSize={14} />
                {item}
              </li>
            ))}
          </ul>
          <a className="cinematic-hero__scroll type-mono-label" href="#about" aria-label="Scroll to About Me">
            <span>Scroll to About Me</span>
            <ArrowDown size={16} aria-hidden="true" data-hero-scroll-arrow />
          </a>
        </div>
      </Container>
    </section>
  )
}

export default Hero
