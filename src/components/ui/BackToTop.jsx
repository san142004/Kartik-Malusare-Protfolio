import { ArrowUp } from 'lucide-react'

function BackToTop({ className = '' }) {
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`back-to-top inline-flex size-11 items-center justify-center rounded-sm border border-white/20 text-ivory transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary ${className}`}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  )
}

export default BackToTop
