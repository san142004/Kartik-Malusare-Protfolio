import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function CertificatePreview({ certificate, eager = false }) {
  const [failedSource, setFailedSource] = useState(null)
  const { image, imageAlt, imageWidth, imageHeight } = certificate

  return (
    <div className="credential-preview" data-credential-image>
      {image && image !== failedSource ? (
        <img src={publicAssetUrl(image)} alt={imageAlt || `Preview of ${certificate.title}`}
          width={imageWidth ?? 960} height={imageHeight ?? 600}
          loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedSource(image)} />
      ) : (
        <p className="credential-preview__fallback"><ImageOff size={20} aria-hidden="true" /> Certificate preview unavailable.</p>
      )}
    </div>
  )
}
