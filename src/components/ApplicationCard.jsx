import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import StatusSelect from './StatusSelect'
import { formatDate } from '../utils/formatDate'
import { statusStyle } from '../utils/statusStyles'

export default function ApplicationCard({ application, onStatusChange }) {
  const { id, company, position, status, location, salary, job_url, applied_at } =
    application

  return (
    <article
      className={`relative grid gap-x-6 gap-y-2 overflow-hidden rounded-xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg py-4 pr-4 pl-6 before:absolute before:inset-y-0 before:left-0 before:w-1.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${statusStyle(status).stripe}`}
    >
      <div className="min-w-0">
        <Link
          to={`/applications/${id}`}
          className="font-display text-lg leading-tight font-semibold text-ink after:absolute after:inset-0 hover:text-accent"
        >
          {position}
        </Link>
        <p className="mt-0.5 text-sm font-medium text-ink-soft">{company}</p>

        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          {location && <li>{location}</li>}
          {salary && <li>{salary}</li>}
          {applied_at && <li>Applied {formatDate(applied_at)}</li>}
          {job_url && (
            <li>
              <a
                href={job_url}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 font-medium text-accent hover:underline"
              >
                Job posting ↗
              </a>
            </li>
          )}
        </ul>
      </div>

      <div className="relative z-10 flex items-center gap-3 sm:justify-self-end">
        <Link
          to={`/applications/${id}`}
          state={{ addInterview: true }}
          className="text-sm font-medium text-accent hover:underline"
        >
          + Interview
        </Link>
        {onStatusChange ? (
          <StatusSelect value={status} onChange={onStatusChange} />
        ) : (
          <StatusBadge status={status} />
        )}
      </div>
    </article>
  )
}
