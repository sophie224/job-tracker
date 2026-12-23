import { useState } from 'react'
import { Link } from 'react-router-dom'
import { t } from '../i18n'

export default function FollowUpItem({ followUp, onDone }) {
  const { application, again, days } = followUp
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleDone() {
    setSaving(true)
    setError(null)
    const { error } = await onDone(application)
    if (error) {
      setError(error.message)
      setSaving(false)
    }
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-4 last:border-0">
      <div className="min-w-0">
        <Link
          to={`/applications/${application.id}`}
          className="text-xl leading-tight font-bold break-words underline underline-offset-3"
        >
          {t('applications.positionAt', application)}
        </Link>
        <p className="text-muted">{t(again ? 'followUps.again' : 'followUps.waiting', { count: days })}</p>
      </div>
      <button type="button" className="btn-secondary" onClick={handleDone} disabled={saving}>
        {saving ? t('common.saving') : t('followUps.done')}
      </button>
      {error && <p className="notice-error w-full" role="alert">{error}</p>}
    </li>
  )
}
