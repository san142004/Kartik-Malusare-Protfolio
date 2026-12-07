import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProjectArtwork({ project, priority = false }) {
  const [failed, setFailed] = useState(null)
  const { thumbnail, thumbnailAlt } = project

  return (
    <div className="project-artwork" data-showcase-art>
      {thumbnail && failed !== thumbnail ? (
        <img src={publicAssetUrl(thumbnail)} alt={thumbnailAlt || ''} width={project.thumbnailWidth ?? 960}
          height={project.thumbnailHeight ?? 600} loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined} decoding="async" onError={() => setFailed(thumbnail)} />
      ) : (
        <div className="project-artwork__fallback">
          <ImageOff size={25} aria-hidden="true" />
          <span>Project artwork unavailable</span>
        </div>
      )}
    </div>
  )
}
