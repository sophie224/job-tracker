import { Link } from 'react-router-dom'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDayAndTime } from '../utils/dateTime'
import CalendarLeaf from './CalendarLeaf'
import { t } from '../i18n'

export default function UpcomingInterviews({ interviews, loading, error, onBand = false }) {
  const muted = onBand ? 'text-band-muted' : 'text-muted'

  return (
    <section>
      <h2 className={onBand ? 'text-xl font-bold' : 'section-title'}>{t('interviews.upcoming')}</h2>

      {loading && <p className={`mt-2 ${muted}`}>{t('common.loading')}</p>}
      {error && <p className="notice-error mt-2">{t('interviews.loadError', { message: error })}</p>}
      {!loading && !error && interviews.length === 0 && (
        <p className={`mt-2 ${muted}`}>{t('interviews.noneUpcoming')}</p>
      )}

      {interviews.length > 0 && (
        <ul className={onBand ? 'mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3' : 'mt-6 flex flex-col gap-6'}>
          {interviews.map(({ id, type, scheduled_at, application }) => (
            <li key={id} className="flex items-center gap-4.5">
              <CalendarLeaf date={scheduled_at} />
              <div className="min-w-0 leading-snug">
                <Link to={`/applications/${application.id}`} className="text-xl leading-tight font-bold underline underline-offset-3">
                  {application.position}
                </Link>
                <p className={muted}>{application.company}, {interviewTypeLabel(type).toLowerCase()}</p>
                <p className={muted}>{formatDayAndTime(scheduled_at)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
