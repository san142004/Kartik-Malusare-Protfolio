import { useRef } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion.js'

import usePointerEffect from '../../hooks/usePointerEffect.js'

function renderSpotlight(element, x, y, { width, height }) {
  element.style.setProperty('--tilt-x', (0.5 - y / height) * 8 + 'deg')
  element.style.setProperty('--tilt-y', (x / width - 0.5) * 9 + 'deg')
  element.style.setProperty('--spotlight-x', x + 'px')
  element.style.setProperty('--spotlight-y', y + 'px')
  element.style.setProperty('--spotlight-opacity', '1')
}

function resetSpotlight(element) {
  element.style.removeProperty('--tilt-x')
  element.style.removeProperty('--tilt-y')
  element.style.removeProperty('--spotlight-x')
  element.style.removeProperty('--spotlight-y')
  element.style.setProperty('--spotlight-opacity', '0')
}

const variants = {
  dark: 'premium-card--dark',
  cinematic: 'premium-card--cinematic',
  light: 'premium-card--light',
  editorial: 'premium-card--editorial',
  glass: 'premium-card--glass',
  outline: 'premium-card--outline',
  spotlight: 'premium-card--spotlight',
}

function Card({
  children,
  variant = 'light',
  hover = false,
  className = '',
  as: Component = 'article',
  ...props
}) {
  const cardRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const premiumVariant = variants[variant] || variants.light

  usePointerEffect(cardRef, variant === 'spotlight' && !reducedMotion, renderSpotlight, resetSpotlight)

  return (
    <Component
      ref={cardRef}
      className={`premium-card ${premiumVariant} ${hover ? 'premium-card--hover' : ''} p-5 sm:p-6 ${className}`}
      {...props}
    >
      <div className="premium-card__content">{children}</div>
    </Component>
  )
}

export default Card
