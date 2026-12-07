import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'

function ProjectGallery({ screenshots = [] }) {
  const [failed, setFailed] = useState(new Set())
  if (!screenshots.length) return null

  return (
    <div className="case-gallery">
      {screenshots.map((shot) => (
        <figure key={shot.src}>
          <div className="case-gallery__frame">
            {failed.has(shot.src) ? (
              <div className="project-artwork__fallback">Image unavailable</div>
            ) : (
              <img src={publicAssetUrl(shot.src)} alt={shot.alt || shot.caption || ''}
                width={shot.width ?? 960} height={shot.height ?? 600} loading="lazy"
                onError={() => setFailed((current) => new Set(current).add(shot.src))} />
            )}
          </div>
          {shot.caption && <figcaption>{shot.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

export default ProjectGallery
