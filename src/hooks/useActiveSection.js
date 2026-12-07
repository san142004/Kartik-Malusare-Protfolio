import { useEffect, useState } from 'react'

function useActiveSection(sectionIds, fallback = 'home') {
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    return sectionIds.includes(hash) ? hash : fallback
  })

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const updateFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (sectionIds.includes(hash)) setActiveSection(hash)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('hashchange', updateFromHash)
    window.addEventListener('popstate', updateFromHash)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', updateFromHash)
      window.removeEventListener('popstate', updateFromHash)
    }
  }, [sectionIds])

  return activeSection
}

export default useActiveSection
