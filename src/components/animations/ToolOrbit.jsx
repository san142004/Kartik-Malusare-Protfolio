import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../../utils/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { publicAssetUrl } from '../../utils/urls.js'
import { profile } from '../../data/profile.js'

function syncOrbitPlayback(tweens, { reduced, active, visible }) {
  const shouldPause = reduced || active || !visible || (typeof document !== 'undefined' && document.hidden)
  for (const tween of tweens) tween.paused(shouldPause)
}

export default function ToolOrbit({ items }) {
  const [active, setActive] = useState(null)
  const orbitRef = useRef(null)
  const tweensRef = useRef([])
  const visibleRef = useRef(true)
  const activeRef = useRef(false)
  const reduced = useReducedMotion()
  const tools = items.filter((item, index) => item.logoPath && items.findIndex((entry) => entry.logoPath === item.logoPath) === index)

  useLayoutEffect(() => {
    const root = orbitRef.current
    if (reduced || !root || !tools.length) {
      tweensRef.current = []
      return undefined
    }

    const context = gsap.context(() => {
      const rings = root.querySelectorAll('.tool-ring')
      tweensRef.current = [...rings].map((ring, index) =>
        gsap.fromTo(
          ring,
          { '--spin': '0deg' },
          {
            '--spin': `${ring.dataset.direction}360deg`,
            duration: index ? 34 : 24,
            ease: 'none',
            repeat: -1,
          },
        ),
      )
    }, orbitRef)

    visibleRef.current = typeof IntersectionObserver === 'undefined'
    const updatePlayback = () => syncOrbitPlayback(tweensRef.current, {
      reduced,
      active: activeRef.current,
      visible: visibleRef.current,
    })

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
        visibleRef.current = entry.isIntersecting
        updatePlayback()
      })
      : null
    observer?.observe(root)
    document.addEventListener('visibilitychange', updatePlayback)
    updatePlayback()

    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
      tweensRef.current = []
      context.revert()
    }
  }, [reduced, tools.length])

  useEffect(() => {
    activeRef.current = active !== null
    syncOrbitPlayback(tweensRef.current, {
      reduced,
      active: activeRef.current,
      visible: visibleRef.current,
    })
  }, [active, reduced])

  return (
    <div ref={orbitRef} className="tool-universe" onMouseLeave={() => setActive(null)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null) }}>
      <div className="orbit-space">
        <div className="tool-sphere" aria-hidden="true"><i /><i /><i /><b>{profile.initials}</b></div>
        {[tools.slice(0, 4), tools.slice(4)].map((ring, index) => (
          <div className="tool-ring" data-direction={index ? '-' : ''} key={index}>
            {ring.map((tool, i) => (
              <button type="button" key={tool.id} style={{ '--angle': i * 360 / ring.length + (index ? 15 : 45) + 'deg' }}
                aria-label={tool.name + ' — ' + tool.status} aria-pressed={active === tool}
                onMouseEnter={() => setActive(tool)} onFocus={() => setActive(tool)} onClick={() => setActive(tool)}>
                <img loading="lazy" src={publicAssetUrl(tool.logoPath)} alt="" width="32" height="32" />
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="tool-caption" aria-live="polite">
        {active ? <><strong>{active.name}</strong><span>{active.status}</span><p>{active.purpose}</p></> :
          <><strong>Marketing toolkit</strong><p>Select a platform to explore its purpose and my learning stage.</p></>}
      </div>
    </div>
  )
}
