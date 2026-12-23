import { useStatusChanges } from '../hooks/useStatusChanges'
import { t } from '../i18n'
import { daysBetween, formatDate } from '../utils/dateTime'
import { statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

function sincePrevious(change, previous) {
  if (!previous) return null
  const days = daysBetween(previous.changed_at, change.changed_at)
  return days === 0 ? t('history.sameDay') : t('history.after', { count: days })
}

export default function StatusHistory({ applicationId, currentStatus }) {
  const { changes, loading, error } = useStatusChanges({ applicationId, currentStatus })

  return (
    <section>
      <h2 className="section-title">{t('history.title')}</h2>

      {loading && <p className="mt-2.5 text-muted">{t('common.loading')}</p>}
      {error && <p className="notice-error mt-3">{t('history.loadError', { message: error })}</p>}
      {!loading && !error && changes.length === 0 && <p className="mt-2.5 text-muted">{t('history.empty')}</p>}

      {!error && changes.length > 0 && (
        <ol className="mt-5">
          {changes.map((change, index) => {
            const { solid } = statusStyle(change.to_status)
            const gap = sincePrevious(change, changes[index - 1])
            return (
              <li key={change.id} className="relative flex gap-4 pb-5 last:pb-0">
                {index < changes.length - 1 && (
                  <span className={`absolute top-3 left-2 h-full w-1.5 ${solid}`} aria-hidden="true" />
                )}
                <span className={`relative mt-0.5 size-5.5 shrink-0 rounded-full border-3 border-band ${solid}`} aria-hidden="true" />
                <p className="leading-snug">
                  <span className="font-bold">{statusLabel(change.to_status)}</span>
                  <span className="block text-muted">
                    {[formatDate(change.changed_at), gap].filter(Boolean).join(', ')}
                  </span>
                </p>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
