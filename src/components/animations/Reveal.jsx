import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap.js'
import { motion } from '../../utils/animationConfig.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

function Reveal({ as: Component = 'div', children, selector = '[data-reveal-item]', className = '', stagger = false, ...props }) {
  const rootRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.from(selector, {
        opacity: 0,
        y: motion.distance,
        duration: motion.duration.reveal,
        stagger: stagger ? motion.stagger : 0,
        ease: motion.ease,
        scrollTrigger: { trigger: element, start: 'top 82%', once: true },
      })
    }, element)

    return () => context.revert()
  }, [reducedMotion, selector, stagger])

  return <Component ref={rootRef} className={className} {...props}>{children}</Component>
}

export default Reveal
