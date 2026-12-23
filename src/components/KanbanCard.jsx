import { Link } from 'react-router-dom'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatMonthDay } from '../utils/dateTime'
import { t } from '../i18n'

export default function KanbanCard({ application, nextInterview, isOverlay = false, children }) {
  const { id, company, position, location } = application

  return (
    <div
      className={`rounded-lg px-4 py-3 leading-snug ${
        isOverlay ? '-rotate-4 cursor-grabbing bg-paper text-band' : 'bg-band-soft'
      } ${children ? 'flex items-center justify-between gap-3' : ''}`}
    >
      <div className="min-w-0">
        <Link to={`/applications/${id}`} className="font-bold break-words hover:underline hover:underline-offset-3">
          {position}
        </Link>
        <p className={`text-sm ${isOverlay ? '' : 'text-band-muted'}`}>{company}</p>
        {nextInterview ? (
          <p className={`mt-1 text-sm font-semibold ${isOverlay ? '' : 'text-interview'}`}>
            {t('board.interviewOn', {
              type: interviewTypeLabel(nextInterview.type),
              date: formatMonthDay(nextInterview.scheduled_at),
            })}
          </p>
        ) : (
          location && <p className={`mt-1 text-sm font-semibold ${isOverlay ? '' : 'text-band-muted'}`}>{location}</p>
        )}
      </div>
      {children}
    </div>
  )
}
