import { useState } from 'react'
import Icon from './Icon'
import Modal from './Modal'

export default function ConfirmDeleteButton({
  onConfirm,
  label = 'Delete',
  title = 'Delete this?',
  description = "You can't undo this.",
  confirmLabel = 'Delete',
  size = 'md',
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
        className={size === 'sm' ? 'btn-ghost-danger' : 'btn-danger'}
        onClick={() => setOpen(true)}
      >
        <Icon name="trash" />
        {label}
      </button>

      <Modal open={open} onClose={close} title={title} size="sm">
        <div className="flex gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger">
            <Icon name="alert" className="size-5" />
          </span>
          <p className="pt-2 text-sm text-ink-soft">{description}</p>
        </div>

        {error && <p className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{error}</p>}

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className="btn-secondary" onClick={close} disabled={deleting} autoFocus>
            Cancel
          </button>
          <button type="button" className="btn-danger-solid" onClick={handleConfirm} disabled={deleting}>
            {deleting ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </Modal>
    </>
  )
}
