import { useState } from 'react'
import { Image, ZoomIn } from 'lucide-react'
import { screenshotTypes } from '../../data/campaigns.js'
import { publicAssetUrl } from '../../utils/urls.js'
import ImageLightbox from './ImageLightbox.jsx'

export default function CampaignScreenshotGallery({ screenshots = [], evidence }) {
  const types = evidence?.map(item => item.type) ?? screenshotTypes
  const [initial, setInitial] = useState(null)
  const [failed, setFailed] = useState([])
  const approved = screenshots.filter(shot => shot.src && shot.alt && shot.approved !== false &&
    (shot.approvalStatus === 'approved' || shot.approved === true))
  const images = types.flatMap(type => approved.filter(shot => shot.type === type && !failed.includes(shot.src)))
  return (
    <div className="cm-gallery">
      {types.map(type => {
        const caption = evidence?.find(item => item.type === type)?.caption
        const group = images.filter(shot => shot.type === type)
        if (!group.length) return (
          <div className="cm-shot" key={type}>
            <Image aria-hidden="true" />{type}
            {caption && <small>{caption}</small>}
            <small>{approved.some(shot => shot.type === type) ? 'Image unavailable' : 'Placeholder · awaiting screenshot'}</small>
          </div>
        )
        return group.map(shot => (
          <button key={shot.src} className="cm-shot" onClick={() => setInitial(images.indexOf(shot))}>
            <img loading="lazy" src={publicAssetUrl(shot.src)} alt={shot.alt}
              onError={() => setFailed(current => [...current, shot.src])} />
            <span>{type} <ZoomIn size={18} aria-hidden="true" /></span>
            {caption && <small>{caption}</small>}
          </button>
        ))
      })}
      {initial !== null && images[initial] && <ImageLightbox images={images} initial={initial} onClose={() => setInitial(null)} />}
    </div>
  )
}
