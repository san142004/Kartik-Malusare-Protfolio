import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../utils/gsap.js'
import { motion } from '../utils/animationConfig.js'
import useReducedMotion from './useReducedMotion.js'

function useScrollReveal(selector = '[data-reveal]', options = {}) {
  const rootRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.from(selector, {
        opacity: 0,
        y: options.distance ?? motion.distance,
        duration: options.duration ?? motion.duration.reveal,
        stagger: options.stagger ?? motion.stagger,
        ease: options.ease ?? motion.ease,
        scrollTrigger: {
          trigger: element,
          start: options.start ?? 'top 80%',
          once: true,
        },
      })
    }, element)

    return () => context.revert()
  }, [reducedMotion, selector, options])

  return rootRef
}

export default useScrollReveal
