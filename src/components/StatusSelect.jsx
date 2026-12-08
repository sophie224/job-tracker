import { useState } from 'react'
import { STATUS_OPTIONS } from '../utils/statuses'
import './StatusBadge.css'
import './StatusSelect.css'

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
    <span className="status-select">
      <select
        className={`status-${value}`}
        value={value}
        onChange={handleChange}
        disabled={saving}
        aria-label="Status"
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {saving && <span className="status-select-hint">Saving...</span>}
      {error && <span className="field-error">{error}</span>}
    </span>
  )
}
