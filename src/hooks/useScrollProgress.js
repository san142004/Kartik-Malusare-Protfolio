import { useLayoutEffect } from 'react'
import { gsap } from '../utils/gsap.js'
import useReducedMotion from './useReducedMotion.js'

export default function useScrollProgress(region, bar, start, end) {
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (reducedMotion || !region.current || !bar.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(bar.current, { '--reading-progress': 0 }, {
        '--reading-progress': 1,
        ease: 'none',
        scrollTrigger: { trigger: region.current, start, end, scrub: true },
      })
    }, region)

    return () => context.revert()
  }, [region, bar, start, end, reducedMotion])
}
