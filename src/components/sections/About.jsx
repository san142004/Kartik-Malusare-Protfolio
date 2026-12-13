import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'
import { BarChart3, BrainCircuit, Sparkles } from 'lucide-react'
import Container from '../ui/Container.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { profile } from '../../data/profile.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import { motion } from '../../utils/animationConfig.js'

const focusIcons = [BarChart3, BrainCircuit, Sparkles]
const placeholder = {
  src: '/images/profile/demo-profile.svg',
  alt: 'Profile illustration placeholder',
}

function animateAbout(timeline, select) {
  timeline
    .from(select('[data-about-intro]'), { ...sectionMotion.heading, stagger: motion.stagger }, 0)
    .from(select('[data-about-rule]'), { scaleX: 0, duration: motion.duration.reveal }, 0)
  const image = select('[data-about-image]')
  if (image.length) {
    timeline.fromTo(image, { clipPath: 'inset(0 0 14% 0)', scale: 0.88, rotationY: -16 },
      { clipPath: 'inset(0 0 0% 0)', scale: 1, rotationY: 0, duration: motion.duration.image }, 0.06)
  }
  const copy = select('[data-about-copy]')
  if (copy.length) timeline.from(copy, sectionMotion.item, 0.15)
}

function About({ content = profile }) {
  const ref = useSectionTimeline(animateAbout)
  const [failedImage, setFailedImage] = useState(null)
  const accent = content.aboutHeadingAccent
  const hasAccent = accent && content.aboutHeading.endsWith(' ' + accent)
  const imageFailed = Boolean(content.aboutImage) && failedImage === content.aboutImage
  const image = imageFailed
    ? (content === profile ? placeholder : null)
    : { src: content.aboutImage, alt: content.aboutImageAlt }

  return (
    <section ref={ref} id="about" className="editorial-about" aria-labelledby="about-heading">
      <Container>
        <div className="editorial-about__grid">
          <header className="editorial-about__header">
            <p className="editorial-kicker" data-about-intro>01 <span>Meet the Marketer</span></p>
            {content.isDemo && <p className="editorial-about__demo" data-about-intro>Development demo profile</p>}
            <h2 id="about-heading" data-about-intro>
              {hasAccent ? <>{content.aboutHeading.slice(0, -accent.length)}<span>{accent}</span></> : content.aboutHeading}
            </h2>
          </header>

          {image?.src ? (
            <figure className="editorial-about__portrait">
              <span className="editorial-about__folio" aria-hidden="true">01</span>
              <div className="editorial-about__image" data-about-image>
                <img
                  src={publicAssetUrl(image.src)}
                  alt={image.alt}
                  width={imageFailed ? 640 : content.aboutImageWidth ?? 640}
                  height={imageFailed ? 640 : content.aboutImageHeight ?? 640}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailedImage(content.aboutImage)}
                />
              </div>
              <figcaption>{content.name}{content.isDemo && <span>Profile placeholder</span>}</figcaption>
            </figure>
          ) : (
            <div className="editorial-about__portrait identity-art" aria-hidden="true">
              <div data-about-image><i /><i /><strong>{content.initials}</strong></div>
            </div>
          )}

          <div className="editorial-about__body">
            <div className="editorial-about__rule" data-about-rule aria-hidden="true" />
            {(content.biography ?? []).map((paragraph) => <p key={paragraph} data-about-copy>{paragraph}</p>)}
            {!!content.focusPoints?.length && (
              <ol className="editorial-about__focus" aria-label="Professional focus">
                {content.focusPoints.map((point, index) => (
                  <li key={point.title} data-about-copy data-depth>
                    <span className="editorial-about__focus-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                    <PremiumIcon icon={focusIcons[index] ?? Sparkles} tone="quiet" iconSize={17} />
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
