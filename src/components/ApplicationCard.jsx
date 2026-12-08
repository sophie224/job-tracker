import { Link } from 'react-router-dom'
import Icon from './Icon'
import StatusBadge from './StatusBadge'
import StatusSelect from './StatusSelect'
import { formatDate } from '../utils/formatDate'
import { statusStyle } from '../utils/statusStyles'

function Meta({ icon, children }) {
  return (
    <li className="flex items-center gap-1.5">
      <Icon name={icon} className="size-3.5 text-faint" />
      {children}
    </li>
  )
}

export default function ApplicationCard({ application, onStatusChange }) {
  const { id, company, position, status, location, salary, job_url, applied_at } =
    application

  return (
    <article
      className={`group relative grid gap-x-6 gap-y-3 overflow-hidden rounded-2xl border border-line bg-surface py-5 pr-5 pl-7 transition before:absolute before:inset-y-0 before:left-0 before:w-1.5 hover:border-line-strong hover:shadow-[0_8px_24px_-12px_rgb(23_32_51/0.25)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${statusStyle(status).stripe}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink-soft">{company}</p>
        <Link
          to={`/applications/${id}`}
          className="mt-0.5 block font-display text-lg leading-snug font-semibold text-ink after:absolute after:inset-0 group-hover:text-accent"
        >
          {position}
        </Link>

        {(location || salary || applied_at || job_url) && (
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
            {location && <Meta icon="pin">{location}</Meta>}
            {salary && <Meta icon="money">{salary}</Meta>}
            {applied_at && <Meta icon="calendar">Applied {formatDate(applied_at)}</Meta>}
            {job_url && (
              <li>
                <a
                  href={job_url}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 flex items-center gap-1.5 font-medium text-accent hover:underline"
                >
                  <Icon name="external" className="size-3.5" />
                  Job posting
                </a>
              </li>
            )}
          </ul>
        )}
      </div>

      <div className="relative z-10 flex items-center gap-2 sm:justify-self-end">
        <Link
          to={`/applications/${id}`}
          state={{ addInterview: true }}
          className="btn-ghost"
        >
          <Icon name="plus" />
          Interview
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
