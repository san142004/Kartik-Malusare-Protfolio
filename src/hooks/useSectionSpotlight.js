import { useCallback } from 'react'
import usePointerEffect, { desktopPointer } from './usePointerEffect.js'

export default function useSectionSpotlight(rootRef, reducedMotion, scope = 'hero') {
  const render = useCallback((root, x, y, bounds) => {
    root.style.setProperty('--' + scope + '-x', x + 'px')
    root.style.setProperty('--' + scope + '-y', y + 'px')
    if (scope === 'hero') {
      root.style.setProperty('--portrait-x', (x / bounds.width - 0.5) * 16 + 'px')
      root.style.setProperty('--portrait-y', (y / bounds.height - 0.5) * 16 + 'px')
    }
    root.setAttribute('data-' + scope + '-pointer-active', '')
  }, [scope])

  const reset = useCallback((root) => {
    root.removeAttribute('data-' + scope + '-pointer-active')
    for (const property of ['--' + scope + '-x', '--' + scope + '-y', '--portrait-x', '--portrait-y']) {
      root.style.removeProperty(property)
    }
  }, [scope])

  usePointerEffect(rootRef, !reducedMotion, render, reset, desktopPointer)
}
