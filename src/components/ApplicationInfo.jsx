import { formatDate } from '../utils/formatDate'
import './ApplicationInfo.css'

export default function ApplicationInfo({ application }) {
  const { location, salary, job_url, applied_at, notes, created_at } = application

  return (
    <div className="application-info">
      <dl className="info-grid">
        <div>
          <dt>Location</dt>
          <dd>{location || '—'}</dd>
        </div>
        <div>
          <dt>Salary</dt>
          <dd>{salary || '—'}</dd>
        </div>
        <div>
          <dt>Applied on</dt>
          <dd>{applied_at ? formatDate(applied_at) : '—'}</dd>
        </div>
        <div>
          <dt>Added to tracker</dt>
          <dd>{formatDate(created_at)}</dd>
        </div>
        <div className="info-full">
          <dt>Job posting</dt>
          <dd>
            {job_url ? (
              <a href={job_url} target="_blank" rel="noreferrer">{job_url}</a>
            ) : (
              '—'
            )}
          </dd>
        </div>
      </dl>

      <h2>Notes</h2>
      {notes ? <p className="info-notes">{notes}</p> : <p className="info-empty">No notes yet.</p>}
    </div>
  )
}
