import { ArrowUp } from 'lucide-react'
import useMagneticInteraction from '../../hooks/useMagneticInteraction.js'

export default function BackToTop({ className = '' }) {
  const ref = useMagneticInteraction()
  const scrollToTop = (event) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (event.detail === 0) document.querySelector('.skip-link')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button ref={ref} data-magnetic type="button" onClick={scrollToTop} aria-label="Back to top" className={`back-to-top ${className}`}>
      <ArrowUp size={19} aria-hidden="true" />
    </button>
  )
}
