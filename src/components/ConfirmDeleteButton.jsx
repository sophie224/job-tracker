import { useState } from 'react'

export default function ConfirmDeleteButton({ onConfirm, label = 'Delete' }) {
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)

  async function handleConfirm() {
    setDeleting(true)
    setError(null)

    const { error } = await onConfirm()

    if (error) {
      setError(error.message)
      setDeleting(false)
    }
  }

  if (!confirming) {
    return (
      <button className="button-danger" onClick={() => setConfirming(true)}>
        {label}
      </button>
    )
  }

  return (
    <span className="confirm-delete">
      <span>Are you sure?</span>
      <button className="button-danger" onClick={handleConfirm} disabled={deleting}>
        {deleting ? 'Deleting...' : 'Yes, delete'}
      </button>
      <button className="button-secondary" onClick={() => setConfirming(false)} disabled={deleting}>
        Cancel
      </button>
      {error && <span className="field-error">{error}</span>}
    </span>
  )
}
