import { useId, useLayoutEffect, useRef } from 'react'
import { Download, ExternalLink, X } from 'lucide-react'
import CertificatePreview from './CertificatePreview.jsx'
import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'

export default function CertificateModal({ certificate, credentialUrl, triggerRef, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = useId()
  const pdf = !certificate.isDemo && isLocalPdfPath(certificate.pdfPath) ? certificate.pdfPath : ''

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const trigger = triggerRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [triggerRef])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
    if (event.key !== 'Tab') return
    const controls = event.currentTarget.querySelectorAll('button, a[href]')
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby={titleId} className="credential-dialog" onKeyDown={handleKeyDown}
      onCancel={(event) => { event.preventDefault(); onClose() }}>
      <header className="credential-dialog__header">
        <div>
          {(certificate.isDemo || certificate.issuer) && <p className="closing-label">{certificate.isDemo ? 'Illustrative demo' : certificate.issuer}</p>}
          <h2 id={titleId}>{certificate.title}</h2>
        </div>
        <button ref={closeRef} type="button" aria-label="Close certificate preview" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="credential-dialog__body">
        <CertificatePreview certificate={certificate} eager />
        {(credentialUrl || pdf) && (
          <div className="credential-dialog__actions">
            {credentialUrl && <a className="closing-text-link" href={credentialUrl} target="_blank" rel="noopener noreferrer">Verify Credential <ExternalLink size={15} aria-hidden="true" /></a>}
            {pdf && <a className="closing-text-link" href={publicAssetUrl(pdf)} download>Download certificate PDF <Download size={15} aria-hidden="true" /></a>}
          </div>
        )}
      </div>
    </dialog>
  )
}
