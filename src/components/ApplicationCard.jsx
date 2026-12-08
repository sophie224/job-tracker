import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import StatusSelect from './StatusSelect'
import { formatDate } from '../utils/formatDate'
import './ApplicationCard.css'

export default function ApplicationCard({ application, onStatusChange }) {
  const { id, company, position, status, location, salary, job_url, applied_at } =
    application

  return (
    <article className="application-card">
      <div className="application-card-header">
        <Link to={`/applications/${id}`} className="application-card-title">
          {position}
        </Link>
        {onStatusChange ? (
          <StatusSelect value={status} onChange={onStatusChange} />
        ) : (
          <StatusBadge status={status} />
        )}
      </div>

      <p className="application-card-company">{company}</p>

      <ul className="application-card-meta">
        {location && <li>📍 {location}</li>}
        {salary && <li>💰 {salary}</li>}
        {applied_at && <li>📅 Applied {formatDate(applied_at)}</li>}
      </ul>

      {job_url && (
        <a href={job_url} target="_blank" rel="noreferrer" className="application-card-link">
          View job posting ↗
        </a>
      )}
    </article>
  )
}
