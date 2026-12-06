import useReducedMotion from '../../hooks/useReducedMotion.js'

function AnimatedBackground() {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className={`hero-animated-background pointer-events-none absolute inset-0 -z-10 ${reducedMotion ? 'motion-disabled' : ''}`}
      aria-hidden="true"
    >
      <span className="hero-teal-glow" />
      <span className="hero-grid" />
    </div>
  )
}

export default AnimatedBackground
