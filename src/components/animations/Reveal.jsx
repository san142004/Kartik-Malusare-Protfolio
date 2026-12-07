import { useCallback } from 'react'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'

function Reveal({ as: Component = 'div', children, selector = '[data-reveal-item]', className = '', stagger = false, ...props }) {
  const animate = useCallback((timeline, select) => {
    const items = select(selector)
    if (items.length) timeline.from(items, { ...sectionMotion.item, stagger: stagger ? sectionMotion.item.stagger : 0 })
  }, [selector, stagger])
  const ref = useSectionTimeline(animate)

  return <Component ref={ref} className={className} {...props}>{children}</Component>
}

export default Reveal
