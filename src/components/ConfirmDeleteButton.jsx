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
      <button className="btn-danger" onClick={() => setConfirming(true)}>
        {label}
      </button>
    )
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-danger-soft py-1 pr-1 pl-3 text-sm font-medium text-danger">
      <span>Are you sure?</span>
      <button className="btn-danger" onClick={handleConfirm} disabled={deleting}>
        {deleting ? 'Deleting...' : 'Yes, delete'}
      </button>
      <button className="btn-secondary" onClick={() => setConfirming(false)} disabled={deleting}>
        Cancel
      </button>
      {error && <span className="w-full text-xs">{error}</span>}
    </span>
  )
}
