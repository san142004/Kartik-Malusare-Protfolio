import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { limitedMotion, formatMetric } from '../../data/campaigns.js'

export default function AnimatedCounter({ metric }) {
  const node = useRef(null)
  const reduced = useReducedMotion()
  const final = formatMetric(metric)
  useLayoutEffect(() => {
    if (limitedMotion || reduced || typeof metric.value !== 'number') return
    const element = node.current
    const counter = { value: 0 }
    const context = gsap.context(() => {
      gsap.to(counter, {
        value: metric.value, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 96%', once: true },
        onUpdate: () => { element.textContent = formatMetric(metric, counter.value) },
      })
    }, node)
    return () => {
      context.revert()
      element.textContent = final
    }
  }, [metric, reduced, final])

  return <><span className="sr-only">{final}</span><span aria-hidden="true" ref={node}>{final}</span></>
}
