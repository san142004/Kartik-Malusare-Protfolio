import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

function isSafeHttpUrl(value) {
  if (!value) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function CertificateModal({ certificate, open, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return undefined

    if (typeof dialog.showModal === 'function') dialog.showModal()
    dialog.querySelector('button')?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleCancel = (event) => {
      event.preventDefault()
      onClose()
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    dialog.addEventListener('cancel', handleCancel)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [open, onClose])

  if (!certificate) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certificate-modal-title"
      className="m-auto max-h-[calc(100vh-2rem)] w-[calc(100%-2rem)] max-w-4xl rounded-md border border-border-light bg-surface-light p-0 text-primary backdrop:bg-primary/80"
    >
      <div className="flex items-center justify-between border-b border-border-light px-5 py-4">
        <h2 id="certificate-modal-title" className="font-heading text-lg font-bold">{certificate.title}</h2>
        <button
          type="button"
          aria-label="Close certificate preview"
          onClick={onClose}
          className="inline-flex size-11 items-center justify-center rounded-sm text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="p-5">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={certificate.imageAlt || ''}
            width="960"
            height="600"
            className="aspect-[16/10] w-full rounded-md border border-border-light object-contain"
          />
        ) : (
          <p className="rounded-md border border-border-light p-6 text-sm text-body-dark">Certificate preview unavailable.</p>
        )}
        {isSafeHttpUrl(certificate.credentialUrl) && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center rounded-sm border border-accent-dark px-4 py-2 text-sm font-bold text-accent-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark"
          >
            Verify Credential
          </a>
        )}
      </div>
    </dialog>
  )
}

export default CertificateModal
