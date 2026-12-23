import { useState } from 'react'
import { STATUSES, statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'
import { t } from '../i18n'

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
    <span className="inline-flex flex-col gap-1">
      <span className="relative inline-flex">
        <select
          className={`min-h-11 min-w-31 cursor-pointer appearance-none rounded-lg py-1 pr-8 pl-3.5 text-sm font-bold text-band transition-[background-color,opacity] duration-300 disabled:cursor-wait disabled:opacity-60 ${statusStyle(value).solid}`}
          value={value}
          onChange={handleChange}
          disabled={saving}
          aria-label={t('status.label')}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status} className="bg-paper">{statusLabel(status)}</option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute top-1/2 right-3 size-3 -translate-y-1/2 fill-none stroke-band stroke-[2.4]"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </span>
      {error && <span className="notice-error" role="alert">{error}</span>}
    </span>
  )
}
