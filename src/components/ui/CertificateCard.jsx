import { useRef, useState } from 'react'
import { BadgeCheck, ExternalLink } from 'lucide-react'
import Badge from './Badge.jsx'
import CertificateModal from './CertificateModal.jsx'

function CertificateCard({ certificate }) {
  const [modalOpen, setModalOpen] = useState(false)
  const triggerRef = useRef(null)
  const isValidCredential =
    typeof certificate.credentialUrl === 'string' &&
    /^https?:\/\//i.test(certificate.credentialUrl)

  const closeModal = () => {
    setModalOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  return (
    <>
      <article className="overflow-hidden rounded-md border border-border-light bg-surface-light">
        {certificate.image && (
          <img
            src={certificate.image}
            alt={certificate.imageAlt || ''}
            width="960"
            height="600"
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        )}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            {certificate.isDemo && <Badge variant="outline">Illustrative demo</Badge>}
            {certificate.verified && <Badge variant="teal"><span className="inline-flex items-center gap-1"><BadgeCheck size={14} aria-hidden="true" />Verified</span></Badge>}
          </div>
          <h3 className="mt-4 font-heading text-lg font-bold text-primary">{certificate.title}</h3>
          {certificate.issuer && <p className="mt-2 text-sm font-semibold text-accent-dark">{certificate.issuer}</p>}
          {(certificate.issueDate || certificate.expiryDate) && (
            <p className="mt-3 text-xs text-body-dark">
              {certificate.issueDate && `Issued ${certificate.issueDate}`}
              {certificate.issueDate && certificate.expiryDate && ' · '}
              {certificate.expiryDate && `Expires ${certificate.expiryDate}`}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            {certificate.image && (
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setModalOpen(true)}
                className="min-h-11 rounded-sm border border-accent-dark px-4 py-2 text-sm font-bold text-accent-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark"
              >
                View Certificate
              </button>
            )}
            {isValidCredential && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 py-2 text-sm font-bold text-accent-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark"
              >
                Verify Credential
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
      {certificate.image && (
        <CertificateModal certificate={certificate} open={modalOpen} onClose={closeModal} />
      )}
    </>
  )
}

export default CertificateCard
