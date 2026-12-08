import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Pause, Play, ScanSearch, Target, TrendingUp } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import Button from '../ui/Button.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { profile } from '../../data/profile.js'
import HeroWaveBackground from '../animations/HeroWaveBackground.jsx'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { gsap } from '../../utils/gsap.js'
import { motion } from '../../utils/animationConfig.js'

const specializationIcons = [Target, ScanSearch, TrendingUp]

function Hero({ content = profile }) {
  const rootRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [canvasAvailable, setCanvasAvailable] = useState(false)
  const reducedMotion = useReducedMotion()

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
      <HeroWaveBackground rootRef={rootRef} paused={paused} reducedMotion={reducedMotion}
        onCanvasAvailability={setCanvasAvailable} />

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
            <Button href="#projects" trailingIcon={<ArrowUpRight size={18} aria-hidden="true" />}>
              Explore My Work
            </Button>
            <Button href="#about" variant="outline" className="button--on-dark">
              About Me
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

        <div className="cinematic-hero__footer">
          <ul className="cinematic-hero__specializations type-mono-label" aria-label="Specializations">
            {content.heroSpecializations.map((item, index) => (
              <li key={item}>
                <PremiumIcon icon={specializationIcons[index]} tone="quiet" iconSize={14} />
                {item}
              </li>
            ))}
          </ul>
          <div className="cinematic-hero__footer-actions">
            <a className="cinematic-hero__scroll type-mono-label" href="#about" aria-label="Scroll to About Me">
              <span>Scroll to About Me</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            {canvasAvailable && !reducedMotion && (
              <button type="button" className="cinematic-hero__motion"
                aria-label={paused ? 'Play background motion' : 'Pause background motion'}
                onClick={() => setPaused((value) => !value)}>
                {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
