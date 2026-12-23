import { t } from '../i18n'
import { averageStageDays } from '../utils/stageTime'
import { statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

export default function StageTimes({ changes, error }) {
  const stages = averageStageDays(changes)

  if (error) return <p className="notice-error">{t('history.loadError', { message: error })}</p>
  if (stages.length === 0) return null

  const longest = Math.max(...stages.map((stage) => stage.days))

  return (
    <section>
      <h2 className="section-title">{t('stageTime.title')}</h2>
      <p className="mt-1.5 text-muted">{t('stageTime.text')}</p>

      <dl className="mt-5 flex flex-col gap-4">
        {stages.map(({ status, days }) => (
          <div key={status}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt className="font-bold">
                {statusLabel(status)}
                {stages.length > 1 && longest > 0 && days === longest && (
                  <span className="ml-2.5 text-sm font-normal text-muted">{t('stageTime.slowest')}</span>
                )}
              </dt>
              <dd className="font-bold tabular-nums">{t('stageTime.days', { count: days })}</dd>
            </div>
            <div className="mt-1.5 h-3 rounded-full bg-sunken" aria-hidden="true">
              <div
                className={`h-full min-w-3 rounded-full ${statusStyle(status).stage}`}
                style={{ width: `${longest === 0 ? 0 : (days / longest) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
