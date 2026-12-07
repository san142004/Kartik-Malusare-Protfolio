import { useId, useRef, useState } from 'react'
import { ArrowUpRight, BadgeCheck, ExternalLink } from 'lucide-react'
import CertificateModal from './CertificateModal.jsx'
import CertificatePreview from './CertificatePreview.jsx'
import { isSafeHttpUrl } from '../../utils/urls.js'

export default function CertificateCard({ certificate, featured = false }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const titleId = useId()
  const verified = !certificate.isDemo && certificate.verified
  const credentialUrl = !certificate.isDemo && isSafeHttpUrl(certificate.credentialUrl) ? certificate.credentialUrl : ''
  const facts = [
    ['Issued', certificate.issueDate],
    ['Expires', certificate.expiryDate],
    ['Credential ID', certificate.credentialId],
  ].filter(([, value]) => !certificate.isDemo && value)

  return (
    <>
      <article className="credential-card" data-featured={featured || undefined}>
        <div className="credential-card__frame"><CertificatePreview certificate={certificate} /></div>
        <div className="credential-card__copy">
          <div className="credential-card__meta closing-label">
            {certificate.issuer && <span>{certificate.issuer}</span>}
            {certificate.isDemo && <span className="credential-card__demo">Illustrative demo</span>}
            {verified && <span className="credential-card__verified"><BadgeCheck size={14} aria-hidden="true" /> Verified</span>}
          </div>
          <h3 id={titleId}>{certificate.title}</h3>
          {!!facts.length && (
            <dl className="credential-card__facts">
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          <div className="credential-card__actions">
            {certificate.image && (
              <button ref={trigger} type="button" className="closing-text-link" aria-describedby={titleId} onClick={() => setOpen(true)}>
                View Certificate <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            )}
            {credentialUrl && (
              <a className="closing-text-link" href={credentialUrl} target="_blank" rel="noopener noreferrer">
                Verify Credential <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
      {open && <CertificateModal certificate={certificate} credentialUrl={credentialUrl} triggerRef={trigger} onClose={() => setOpen(false)} />}
    </>
  )
}
