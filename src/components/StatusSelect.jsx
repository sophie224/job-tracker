import { useState } from 'react'
import { STATUS_OPTIONS } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

export default function StatusSelect({ value, onChange }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleChange(event) {
    setSaving(true)
    setError(null)

    const { error } = await onChange(event.target.value)

    setSaving(false)
    if (error) setError(error.message)
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <span className="relative inline-flex">
        <select
          className={`cursor-pointer appearance-none rounded-full border-0 py-1 pr-7 pl-3 text-xs font-semibold disabled:cursor-wait disabled:opacity-60 ${statusStyle(value).badge}`}
          value={value}
          onChange={handleChange}
          disabled={saving}
          aria-label="Status"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute top-1/2 right-2.5 size-3 -translate-y-1/2 opacity-60"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </span>
      {saving && <span className="text-xs text-muted">Saving...</span>}
      {error && <span className="text-xs text-danger">{error}</span>}
    </span>
  )
}
