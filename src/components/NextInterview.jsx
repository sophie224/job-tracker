import { Link } from 'react-router-dom'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'

export default function NextInterview() {
  const { interviews, loading, error } = useUpcomingInterviews(1)
  const next = interviews[0]

  return (
    <section className="panel flex flex-col gap-2 border-l-4 border-l-interview p-5 sm:p-6">
      <h2 className="text-lg font-semibold">Next interview</h2>
      {loading && <p className="text-sm text-muted">Loading...</p>}
      {error && <p className="text-sm text-danger">Couldn't load interviews: {error}</p>}
      {!loading && !error && !next && (
        <p className="text-sm text-muted">Nothing scheduled. Add one on an application's page.</p>
      )}
      {next && (
        <>
          <p className="font-display text-2xl font-bold tabular-nums">{formatDateTime(next.scheduled_at)}</p>
          <Link to={`/applications/${next.application.id}`} className="font-medium text-accent hover:underline">
            {next.application.position} at {next.application.company}
          </Link>
          <p className="text-sm text-muted">{interviewTypeLabel(next.type)}</p>
        </>
      )}
    </section>
  )
}
