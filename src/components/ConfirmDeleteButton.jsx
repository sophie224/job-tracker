import { useState } from 'react'
import Modal from './Modal'
import { t } from '../i18n'

export default function ConfirmDeleteButton({
  onConfirm,
  label = t('common.delete'),
  title,
  description,
  confirmLabel,
  className = 'btn-secondary',
}) {
  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)

  async function handleConfirm() {
    setDeleting(true)
    setError(null)

    const { error } = await onConfirm()

    if (error) {
      setError(error.message)
      setDeleting(false)
      return
    }

    setDeleting(false)
    setOpen(false)
  }

  function close() {
    if (deleting) return
    setOpen(false)
    setError(null)
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
      >
        {label}
      </button>

      <Modal open={open} onClose={close} title={title} size="sm">
        <p className="text-ink-soft">{description}</p>

        {error && <p className="mt-4 notice-error">{error}</p>}

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className="btn-secondary" onClick={close} disabled={deleting} autoFocus>
            {t('common.cancel')}
          </button>
          <button type="button" className="btn-primary" onClick={handleConfirm} disabled={deleting}>
            {deleting ? t('common.deleting') : confirmLabel}
          </button>
        </div>
      </Modal>
    </>
  )
}
