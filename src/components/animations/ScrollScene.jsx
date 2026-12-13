import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

export default function ScrollScene({ children }) {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !root.current) return undefined
    const context = gsap.context((scope) => {
      const select = scope.selector
      const scrub = (trigger, start = 'top bottom', end = 'bottom top') =>
        ({ trigger, start, end, scrub: 0.45, invalidateOnRefresh: true })

      gsap.fromTo(select('.page-progress'), { scaleX: 0 }, {
        scaleX: 1, ease: 'none', scrollTrigger: scrub(root.current, 0, 'max'),
      })
      const hero = select('#home')[0]
      const camera = gsap.timeline({ scrollTrigger: scrub(hero, 'top top') })
      camera.to(select('.flight-camera'), {
        rotationY: () => window.innerWidth >= 960 ? 12 : 4,
        rotationX: -6, z: () => window.innerWidth >= 960 ? 130 : 24,
        yPercent: () => window.innerWidth >= 960 ? 14 : 3, ease: 'none',
      }, 0)
        .to(select('.satellite-google'), { yPercent: 42, rotation: 8 }, 0)
        .to(select('.satellite-meta'), { yPercent: -46, rotation: -9 }, 0)
        .to(select('.hero-wave'), { yPercent: 12, ease: 'none' }, 0)

      for (const ring of select('.tool-ring')) {
        gsap.fromTo(ring, { '--spin': '0deg' }, {
          '--spin': ring.dataset.direction + '36deg', ease: 'none',
          scrollTrigger: scrub(ring.closest('.tools-ecosystem')),
        })
      }

      const education = select('.academic-section__list')[0]
      if (education) {
        gsap.fromTo(education, { '--timeline-fill': 0 }, {
          '--timeline-fill': 1, ease: 'none', scrollTrigger: scrub(education, 'top 86%', 'bottom 70%'),
        })
      }
      for (const panel of select('[data-depth], .academic-entry, .journey-milestone__card, .credential-card, .contact-panel')) {
        gsap.fromTo(panel, { '--depth': 1 }, {
          '--depth': 0, ease: 'none', scrollTrigger: scrub(panel, 'top 98%', 'top 68%'),
        })
      }
      for (const layer of select('.dust')) {
        gsap.fromTo(layer, { yPercent: 8 }, {
          yPercent: layer.classList.contains('dust-far') ? -4 : -16, ease: 'none', scrollTrigger: scrub(layer.parentElement),
        })
      }
    }, root)
    return () => context.revert()
  }, [reduced])

  return (
    <div ref={root} className="scroll-scene">
      <div className="page-progress" aria-hidden="true" />
      {children}
    </div>
  )
}
