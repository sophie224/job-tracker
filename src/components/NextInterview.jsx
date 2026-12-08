import { Link } from 'react-router-dom'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'

export default function NextInterview() {
  const { interviews, loading, error } = useUpcomingInterviews(1)
  const next = interviews[0]

  return (
    <section className="next-interview">
      <h2>Next interview</h2>
      {loading && <p className="next-interview-muted">Loading...</p>}
      {error && <p className="field-error">Couldn't load interviews: {error}</p>}
      {!loading && !error && !next && (
        <p className="next-interview-muted">Nothing scheduled. Add one on an application's page.</p>
      )}
      {next && (
        <>
          <p className="next-interview-date">{formatDateTime(next.scheduled_at)}</p>
          <Link to={`/applications/${next.application.id}`}>
            {next.application.position} at {next.application.company}
          </Link>
          <p className="next-interview-muted">{interviewTypeLabel(next.type)}</p>
        </>
      )}
    </section>
  )
}
