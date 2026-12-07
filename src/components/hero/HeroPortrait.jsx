import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'
import { Crosshair } from 'lucide-react'
import { profile } from '../../data/profile.js'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import OrbitalGraphics from './OrbitalGraphics.jsx'

const placeholder = profile.profileImage
const placeholderAlt = profile.profileImageAlt

function HeroPortrait({ content }) {
  const [failedImage, setFailedImage] = useState(null)
  const usePlaceholder = !content.profileImage || content.profileImage === failedImage
  const source = usePlaceholder ? placeholder : content.profileImage

  return (
    <div className="hero-portrait">
      <div className="hero-portrait__planes">
        <OrbitalGraphics />
        <div className="hero-portrait__rim" aria-hidden="true" />
        <div className="hero-portrait__frame" data-hero-frame>
          <img
            key={source}
            src={publicAssetUrl(source)}
            alt={usePlaceholder ? placeholderAlt : content.profileImageAlt}
            width={usePlaceholder ? 640 : content.profileImageWidth ?? 640}
            height={usePlaceholder ? 640 : content.profileImageHeight ?? 640}
            fetchPriority="high"
            className={source === placeholder ? 'hero-portrait__placeholder' : undefined}
            onError={() => {
              if (source !== placeholder) setFailedImage(source)
            }}
          />
        </div>
        <div className="hero-portrait__target" aria-hidden="true" data-hero-detail>
          <PremiumIcon icon={Crosshair} tone="dark" size="lg" />
        </div>
        <svg className="hero-portrait__signal" viewBox="0 0 108 44" fill="none" aria-hidden="true" data-hero-detail>
          <path d="M2 39h104M9 5v34M30 20v19M51 20v19M72 20v19M93 20v19" stroke="currentColor" opacity=".23" />
          <path d="m9 31 19-5 14 3 20-12 14 3L99 6" stroke="currentColor" />
          <circle cx="99" cy="6" r="2.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  )
}

export default HeroPortrait
