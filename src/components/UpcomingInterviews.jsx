import { Link } from 'react-router-dom'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'

export default function UpcomingInterviews() {
  const { interviews, loading, error } = useUpcomingInterviews(5)

  return (
    <section className="rounded-xl border border-interview/40 bg-interview-soft/60 p-4">
      <h2 className="text-base font-semibold">Upcoming interviews</h2>

      {loading && <p className="mt-1 text-sm text-muted">Loading...</p>}
      {error && <p className="mt-1 text-sm text-danger">Couldn't load interviews: {error}</p>}
      {!loading && !error && interviews.length === 0 && (
        <p className="mt-1 text-sm text-muted">No upcoming interviews.</p>
      )}

      {interviews.length > 0 && (
        <ul className="mt-2 divide-y divide-interview/20">
          {interviews.map((interview) => (
            <li key={interview.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-2 text-sm">
              <span className="w-full font-semibold text-ink tabular-nums sm:w-52">
                {formatDateTime(interview.scheduled_at)}
              </span>
              <Link
                to={`/applications/${interview.application.id}`}
                className="font-medium text-accent hover:underline"
              >
                {interview.application.position} at {interview.application.company}
              </Link>
              <span className="text-muted">{interviewTypeLabel(interview.type)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
