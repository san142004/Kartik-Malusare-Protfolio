import { useState } from 'react'

function ProjectGallery({ screenshots = [] }) {
  const [failed, setFailed] = useState(new Set())
  if (!screenshots.length) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {screenshots.map((shot) => (
        <figure key={shot.src} className="overflow-hidden rounded-md border border-border-light bg-white">
          {failed.has(shot.src) ? (
            <div className="flex aspect-[16/10] items-center justify-center text-sm text-body-dark">Image unavailable</div>
          ) : (
            <img
              src={shot.src}
              alt={shot.alt || ''}
              width="960"
              height="600"
              loading="lazy"
              onError={() => setFailed((current) => new Set(current).add(shot.src))}
              className="aspect-[16/10] w-full object-cover"
            />
          )}
          {shot.caption && <figcaption className="p-3 text-sm text-body-dark">{shot.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

export default ProjectGallery
