import { useCallback } from 'react'
import usePointerEffect, { desktopPointer } from './usePointerEffect.js'

export default function useSectionSpotlight(rootRef, reducedMotion, scope) {
  const render = useCallback((root, x, y) => {
    root.style.setProperty('--' + scope + '-x', x + 'px')
    root.style.setProperty('--' + scope + '-y', y + 'px')
    root.setAttribute('data-' + scope + '-pointer-active', '')
  }, [scope])

  const reset = useCallback((root) => {
    root.removeAttribute('data-' + scope + '-pointer-active')
    for (const property of ['--' + scope + '-x', '--' + scope + '-y']) {
      root.style.removeProperty(property)
    }
  }, [scope])

  usePointerEffect(rootRef, !reducedMotion, render, reset, desktopPointer)
}
