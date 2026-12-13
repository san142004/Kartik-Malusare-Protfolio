import { useEffect, useRef } from 'react'
import { desktopPointer } from '../../hooks/usePointerEffect.js'

const layers = [
  { depth: 0.25, speed: 0.24, amplitude: 0.074, opacity: 0.57 },
  { depth: 0.62, speed: 0.31, amplitude: 0.115, opacity: 0.76 },
  { depth: 1, speed: 0.39, amplitude: 0.16, opacity: 1 },
]

function createMesh(context, width) {
  const compact = width < 600
  const rows = compact ? 5 : width < 1000 ? 8 : 12
  const columns = compact ? 32 : width < 1000 ? 56 : 84
  // Denser samples on the left give the mesh a vanishing point.
  const positions = Array.from({ length: columns + 1 }, (_, index) => (index / columns) ** 1.29)
  const xs = positions.map((u) => (u * 1.12 - 0.06) * width)
  const ys = Array.from({ length: rows }, () => new Float32Array(columns + 1))
  const ink = context.createLinearGradient(0, 0, width, 0)
  const palette = getComputedStyle(context.canvas)
  const wine = palette.getPropertyValue('--rgb-wine')
  const rose = palette.getPropertyValue('--rgb-rose-soft')
  ink.addColorStop(0, `rgb(${wine} / 24%)`)
  ink.addColorStop(0.43, `rgb(${wine} / 52%)`)
  ink.addColorStop(0.82, `rgb(${rose} / 70%)`)
  ink.addColorStop(1, `rgb(${wine} / 62%)`)
  return { compact, rows, columns, positions, xs, ys, ink, particles: `rgb(${rose} / 72%)` }
}

function drawMesh(context, mesh, width, height, time, pointer) {
  const { compact, rows, columns, positions, xs, ys, ink } = mesh
  const motionTime = time * (compact ? 0.7 : 1)
  const influenceRadius = Math.min(width * 0.29, 310)

  context.clearRect(0, 0, width, height)
  context.lineWidth = 1
  context.strokeStyle = ink
  context.fillStyle = mesh.particles

  for (const { depth, speed, amplitude, opacity } of layers) {
    const phase = motionTime * speed + depth * 2.6
    for (let row = 0; row < rows; row += 1) {
      const spread = row / (rows - 1) - 0.5
      for (let column = 0; column <= columns; column += 1) {
        const u = positions[column]
        const perspective = 0.22 + u * 0.93
        const wave = Math.sin(u * 7.6 - phase + spread * 1.9)
          + 0.38 * Math.cos(u * 13 + phase * 0.71 + spread * 2.4)
        const baseY = height * (0.76 - u * (compact ? 0.12 : 0.36)
          + depth * 0.12 + spread * perspective * 0.32
          + wave * amplitude * (0.31 + u * 0.69))
        const distance = pointer.strength > 0
          ? Math.hypot(xs[column] - pointer.x, baseY - pointer.y) / influenceRadius
          : 1
        const lift = Math.max(0, 1 - distance) ** 2 * pointer.strength
        ys[row][column] = baseY + lift * (pointer.y - baseY) * 0.26
      }
    }

    context.globalAlpha = opacity * 0.48
    context.beginPath()
    for (const line of ys) {
      context.moveTo(xs[0], line[0])
      for (let column = 1; column <= columns; column += 1) context.lineTo(xs[column], line[column])
    }
    context.stroke()

    context.globalAlpha = opacity * 0.21
    context.beginPath()
    for (let column = 2; column < columns; column += compact ? 4 : 3) {
      context.moveTo(xs[column], ys[0][column])
      for (let row = 1; row < rows; row += 1) context.lineTo(xs[column], ys[row][column])
    }
    context.stroke()

    context.globalAlpha = opacity * 0.85
    context.beginPath()
    for (let row = 0; row < rows; row += 1) {
      for (let column = 2 + row % 4; column < columns; column += compact ? 6 : 5) {
        const x = xs[column]
        const y = ys[row][column]
        const radius = 0.48 + depth * (0.28 + column / columns * 0.66)
        context.moveTo(x + radius, y)
        context.arc(x, y, radius, 0, Math.PI * 2)
      }
    }
    context.fill()
  }
  context.globalAlpha = 1
}

export default function HeroWaveBackground({ rootRef, reducedMotion }) {
  const canvasRef = useRef(null)
  const lightRef = useRef(null)
  const elapsedRef = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const light = lightRef.current
    let context
    try {
      context = canvas.getContext('2d')
    } catch {
      // CSS supplies a static composition when Canvas 2D is unavailable.
    }
    if (!context) return undefined
    canvas.setAttribute('data-ready', '')

    const pointerMedia = window.matchMedia(desktopPointer)
    const pointer = { x: 0, y: 0, strength: 0 }
    let pointerEvent
    let width = 0
    let height = 0
    let pixelRatio = 1
    let mesh
    let visible = typeof IntersectionObserver === 'undefined'
    let frame
    let previousTime
    const motionAllowed = !reducedMotion

    const draw = () => {
      if (!mesh) return
      drawMesh(context, mesh, width, height, reducedMotion ? 0 : elapsedRef.current, pointer)
    }

    const resize = () => {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      if (!nextWidth || !nextHeight) return
      // A backing-pixel cap keeps the decorative mesh affordable on large or high-DPI screens.
      const pixelBudget = nextWidth < 600 ? 460_000 : 900_000
      const nextRatio = Math.min(window.devicePixelRatio || 1, Math.sqrt(pixelBudget / (nextWidth * nextHeight)))
      if (width === nextWidth && height === nextHeight && pixelRatio === nextRatio) return
      width = nextWidth
      height = nextHeight
      pixelRatio = nextRatio
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      mesh = createMesh(context, width)
      draw()
    }

    const clearPointer = () => { pointerEvent = undefined }
    const movePointer = (event) => {
      if (visible && !document.hidden && pointerMedia.matches && event.pointerType === 'mouse') {
        pointerEvent = event
      }
    }

    const tick = (now) => {
      const delta = previousTime === undefined ? 0 : Math.min((now - previousTime) / 1000, 0.05)
      previousTime = now
      elapsedRef.current += delta
      const ease = 1 - Math.exp(-delta * 9)
      if (pointerEvent) {
        const bounds = canvas.getBoundingClientRect()
        const x = pointerEvent.clientX - bounds.left
        const y = pointerEvent.clientY - bounds.top
        if (x < 0 || x > width || y < 0 || y > height) clearPointer()
        else {
          if (pointer.strength === 0) {
            pointer.x = x
            pointer.y = y
          }
          pointer.x += (x - pointer.x) * ease
          pointer.y += (y - pointer.y) * ease
        }
      }
      pointer.strength += ((pointerEvent ? 1 : 0) - pointer.strength) * ease
      if (!pointerEvent && pointer.strength < 0.002) pointer.strength = 0
      if (pointer.strength || light.style.opacity !== '0') {
        light.style.transform = `translate(${pointer.x}px, ${pointer.y}px) translate(-50%, -50%)`
        light.style.opacity = pointer.strength
      }
      draw()
      frame = window.requestAnimationFrame(tick)
    }

    const stop = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      frame = undefined
      previousTime = undefined
      clearPointer()
      pointer.strength = 0
      light.style.opacity = 0
    }

    let disposed = false
    const sync = () => {
      if (disposed) return
      if (motionAllowed && visible && !document.hidden) {
        frame ??= window.requestAnimationFrame(tick)
      } else {
        stop()
      }
    }

    resize()
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    resizeObserver?.observe(canvas)
    window.addEventListener('resize', resize)

    const intersectionObserver = motionAllowed && typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        sync()
      })
      : null
    intersectionObserver?.observe(root)

    if (motionAllowed) {
      root.addEventListener('pointermove', movePointer, { passive: true })
      root.addEventListener('pointerleave', clearPointer)
      root.addEventListener('pointercancel', clearPointer)
      pointerMedia.addEventListener('change', clearPointer)
      document.addEventListener('visibilitychange', sync)
      window.addEventListener('blur', clearPointer)
      sync()
    }

    return () => {
      disposed = true
      stop()
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      window.removeEventListener('resize', resize)
      root.removeEventListener('pointermove', movePointer)
      root.removeEventListener('pointerleave', clearPointer)
      root.removeEventListener('pointercancel', clearPointer)
      pointerMedia.removeEventListener('change', clearPointer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('blur', clearPointer)
      canvas.removeAttribute('data-ready')
    }
  }, [rootRef, reducedMotion])

  return (
    <div className="hero-wave" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-wave__canvas" aria-hidden="true" />
      <div className="hero-wave__fallback" />
      <div className="hero-wave__atmosphere">
        <div ref={lightRef} className="hero-wave__pointer-light" />
      </div>
      <div className="hero-wave__shade" />
    </div>
  )
}
