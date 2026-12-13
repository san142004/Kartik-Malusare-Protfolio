import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'
import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Download, Users, ScanSearch, Target, TrendingUp } from 'lucide-react'
import PerformancePanel from '../projects/PerformancePanel.jsx'
import { projects } from '../../data/projects.js'
import useMagneticInteraction from '../../hooks/useMagneticInteraction.js'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import Button from '../ui/Button.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { profile } from '../../data/profile.js'
import HeroWaveBackground from '../animations/HeroWaveBackground.jsx'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { gsap } from '../../utils/gsap.js'
import { motion } from '../../utils/animationConfig.js'
import usePointerEffect, { desktopPointer } from '../../hooks/usePointerEffect.js'

function parallax(node, x, y, bounds) {
  node.style.setProperty('--look-x', (x / bounds.width - 0.5) * 12 + 'deg')
  node.style.setProperty('--look-y', (0.5 - y / bounds.height) * 10 + 'deg')
}

function reset(node) {
  node.style.removeProperty('--look-x')
  node.style.removeProperty('--look-y')
}

const specializationIcons = [Target, ScanSearch, TrendingUp, Users]

function Hero({ content = profile }) {
  const work = useMagneticInteraction()
  const connect = useMagneticInteraction()
  const rootRef = useRef(null)
  const stage = useRef(null)
  const reducedMotion = useReducedMotion()
  usePointerEffect(stage, !reducedMotion, parallax, reset, desktopPointer)

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const context = gsap.context(() => {}, rootRef)
    try {
      context.add(() => {
        const timeline = gsap.timeline({ defaults: { ease: motion.easeStrong, clearProps: 'all' } })
          .from('[data-hero-intro]', { opacity: 0, y: 8, duration: motion.duration.menu, stagger: motion.stagger }, 0)
          .from('[data-hero-title]', { opacity: 0.6, y: 12, duration: motion.duration.menu }, 0.04)
          .from('[data-hero-description]', { opacity: 0, y: 10, duration: motion.duration.menu, stagger: motion.stagger }, 0.13)
          .from('[data-hero-actions]', { opacity: 0.45, duration: motion.duration.menu }, 0.18)
        const accentText = rootRef.current.querySelector('[data-hero-accent]')
        if (accentText) timeline.from(accentText, { opacity: 0.4, y: 8, duration: motion.duration.menu }, 0.11)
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
      <HeroWaveBackground rootRef={rootRef} reducedMotion={reducedMotion} />

      <Container className="cinematic-hero__layout">
        <div className="cinematic-hero__copy">
          <p data-hero-intro className="cinematic-hero__eyebrow type-mono-label">{content.eyebrow}</p>
          <p data-hero-intro className="cinematic-hero__name">
            {content.name}
            {content.isDemo && <span className="type-mono-label">Development demo</span>}
          </p>

          <h1 id="hero-heading" data-hero-title className="cinematic-hero__title">
            {hasAccent ? (
              <>{content.heroHeadline.slice(0, -accent.length)}<span data-hero-accent>{accent}</span></>
            ) : content.heroHeadline}
          </h1>
          <p data-hero-description className="cinematic-hero__designation">{content.designation}</p>
          <p data-hero-description className="cinematic-hero__description">{content.headline}</p>

          <div data-hero-actions className="cinematic-hero__actions">
            <Button ref={work} data-magnetic="" href="#projects" trailingIcon={<ArrowUpRight size={18} aria-hidden="true" />}>
              Explore My Work
            </Button>
            <Button ref={connect} data-magnetic="" href="#contact" variant="outline" className="button--on-dark">
              Let’s Connect
            </Button>
            {resumeAvailable && (
              <Button href={publicAssetUrl(content.resumePath)} download variant="outline" className="button--on-dark"
                leadingIcon={<Download size={18} aria-hidden="true" />}>
                Download CV
              </Button>
            )}
          </div>
          {Object.keys(content.socialLinks ?? {}).length > 0 && <SocialLinks links={content.socialLinks} />}
        </div>

        <div ref={stage} className="flight-stage" aria-hidden="true">
          <svg className="flight-orbits" viewBox="0 0 500 500" fill="none" aria-hidden="true">
            <ellipse cx="250" cy="250" rx="276" ry="144" transform="rotate(-34 250 250)" stroke="var(--cyan)" />
            <ellipse cx="250" cy="250" rx="274" ry="166" transform="rotate(36 250 250)" stroke="var(--violet)" />
          </svg>
          <div className="flight-camera">
            <PerformancePanel project={projects[0]} preview />
          </div>
        </div>
        <div className="cinematic-hero__footer">
          <ul className="cinematic-hero__specializations type-mono-label" aria-label="Specializations">
            {content.heroSpecializations.map((item, index) => (
              <li key={item}>
                <PremiumIcon icon={specializationIcons[index]} tone="quiet" iconSize={14} />
                {item}
              </li>
            ))}
          </ul>
          <a className="cinematic-hero__scroll type-mono-label" href="#about" aria-label="Scroll to About Me">
            <span>Scroll to About Me</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  )
}

export default Hero
