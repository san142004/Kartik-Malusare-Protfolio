import { useEffect } from 'react'

const finePointer = '(hover: hover) and (pointer: fine)'
export const desktopPointer = '(min-width: 900px) and ' + finePointer

export default function usePointerEffect(ref, enabled, render, reset, query = finePointer) {
  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return undefined

    const media = window.matchMedia(query)
    let frame
    let point

    const clear = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      frame = undefined
      reset(element)
    }

    const paint = () => {
      frame = undefined
      const bounds = element.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const x = Math.max(0, Math.min(bounds.width, point.x - bounds.left))
      const y = Math.max(0, Math.min(bounds.height, point.y - bounds.top))
      render(element, x, y, bounds)
    }

    const move = (event) => {
      if (!media.matches || event.pointerType === 'touch') return
      point = { x: event.clientX, y: event.clientY }
      frame ??= window.requestAnimationFrame(paint)
    }

    element.addEventListener('pointermove', move, { passive: true })
    element.addEventListener('pointerleave', clear)
    element.addEventListener('pointercancel', clear)
    media.addEventListener('change', clear)
    window.addEventListener('blur', clear)

    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', clear)
      element.removeEventListener('pointercancel', clear)
      media.removeEventListener('change', clear)
      window.removeEventListener('blur', clear)
      clear()
    }
  }, [ref, enabled, render, reset, query])
}
