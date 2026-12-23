import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import StageTrack from './StageTrack'
import StatusSelect from './StatusSelect'
import { formatDate } from '../utils/dateTime'
import { t } from '../i18n'

export default function ApplicationCard({ application, onStatusChange, delay }) {
  const { id, company, position, status, location, salary, job_url, applied_at } = application
  const details = [
    location,
    salary,
    applied_at && t('applications.appliedOn', { date: formatDate(applied_at) }),
  ].filter(Boolean)

  return (
    <Reveal as="li" delay={delay} className="flex flex-col gap-x-7 gap-y-3 border-b border-line py-4.5 md:flex-row md:items-center">
      <div className="min-w-0 flex-1">
        <Link
          to={`/applications/${id}`}
          className="text-2xl leading-tight font-bold break-words hover:underline hover:underline-offset-4"
        >
          {position}
        </Link>
        <p className="mt-0.5 flex flex-wrap gap-x-3">
          <span className="font-semibold">{company}</span>
          {details.length > 0 && <span className="text-muted first-letter:uppercase">{details.join(', ')}</span>}
          {job_url && <a href={job_url} target="_blank" rel="noreferrer" className="text-link">{t('applications.posting')}</a>}
        </p>
      </div>

      <StageTrack status={status} />

      <div className="flex flex-wrap items-start gap-2.5">
        <Link to={`/applications/${id}`} state={{ addInterview: true }} className="btn-secondary">
          {t('interviews.add')}
        </Link>
        <StatusSelect value={status} onChange={onStatusChange} />
      </div>
    </Reveal>
  )
}
