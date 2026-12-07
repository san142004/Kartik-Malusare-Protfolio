import { useRef } from 'react'
import usePointerEffect, { desktopPointer } from './usePointerEffect.js'
import useReducedMotion from './useReducedMotion.js'

function render(element, x, y, { width, height }) {
  element.style.setProperty('--magnetic-x', (x / width - 0.5) * 8 + 'px')
  element.style.setProperty('--magnetic-y', (y / height - 0.5) * 6 + 'px')
}

function reset(element) {
  element.style.removeProperty('--magnetic-x')
  element.style.removeProperty('--magnetic-y')
}

export default function useMagneticInteraction() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  usePointerEffect(ref, !reducedMotion, render, reset, desktopPointer)
  return ref
}
