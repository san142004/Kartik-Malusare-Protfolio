import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut, X } from 'lucide-react'
import { publicAssetUrl } from '../../utils/urls.js'

export default function ImageLightbox({ images, initial, onClose }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const [index, setIndex] = useState(initial)
  const [zoom, setZoom] = useState(false)
  const image = images[index]
  const multiple = images.length > 1

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  function move(step) {
    setZoom(false)
    setIndex(current => (current + step + images.length) % images.length)
  }

  return (
    <dialog ref={dialog} className="cm-dialog" aria-label={image.type}
      onClose={event => { if (!event.currentTarget.open) onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' && !zoom) move(1)
        if (event.key === 'ArrowLeft' && !zoom) move(-1)
      }}>
      <div className="cm-row">
        <span aria-live="polite">{image.type} · {index + 1} / {images.length}</span>
        {multiple && <button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button>}
        {multiple && <button aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button>}
        <button aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button aria-label="Close screenshot" onClick={() => dialog.current.close()}><X /></button>
      </div>
      <div className="cm-viewport" key={image.src} tabIndex={0} role="region" aria-label="Screenshot view"
        onTouchStart={event => { touch.current = event.touches[0] }}
        onTouchEnd={event => {
          if (!multiple || zoom || !touch.current) return
          const dx = event.changedTouches[0].clientX - touch.current.clientX
          const dy = event.changedTouches[0].clientY - touch.current.clientY
          if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1)
        }}>
        <img src={publicAssetUrl(image.src)} alt={image.alt} style={{ width: zoom ? '200%' : '100%' }} />
      </div>
    </dialog>
  )
}
