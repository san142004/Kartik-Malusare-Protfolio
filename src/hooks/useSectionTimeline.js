import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsap.js'
import { motion } from '../utils/animationConfig.js'
import useReducedMotion from './useReducedMotion.js'

export const sectionMotion = {
  heading: { y: 12, duration: motion.duration.reveal },
  item: { y: 8, opacity: 0.62, duration: motion.duration.menu, stagger: motion.stagger },
}

export default function useSectionTimeline(animate, enabled = true, entrance = false) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (!enabled || reducedMotion || !ref.current) return undefined

    const context = gsap.context((scope) => {
      const play = scope.add(null, () => {
        const timeline = gsap.timeline({
          defaults: { ease: motion.ease, clearProps: 'opacity,transform,transformOrigin,clipPath,strokeDashoffset' },
        })
        animate(timeline, scope.selector)
      })
      if (entrance) play()
      else ScrollTrigger.create({ trigger: ref.current, start: 'top 82%', once: true, onEnter: play })
    }, ref)

    return () => context.revert()
  }, [animate, enabled, entrance, reducedMotion])

  return ref
}
