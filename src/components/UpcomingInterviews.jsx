import { Link } from 'react-router-dom'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'
import './UpcomingInterviews.css'

export default function UpcomingInterviews() {
  const { interviews, loading, error } = useUpcomingInterviews(5)

  return (
    <section className="upcoming">
      <h2>Upcoming interviews</h2>

      {loading && <p className="upcoming-message">Loading...</p>}
      {error && <p className="upcoming-message field-error">Couldn't load interviews: {error}</p>}
      {!loading && !error && interviews.length === 0 && (
        <p className="upcoming-message">No upcoming interviews.</p>
      )}

      {interviews.length > 0 && (
        <ul className="upcoming-items">
          {interviews.map((interview) => (
            <li key={interview.id}>
              <span className="upcoming-date">{formatDateTime(interview.scheduled_at)}</span>
              <Link to={`/applications/${interview.application.id}`}>
                {interview.application.position} at {interview.application.company}
              </Link>
              <span className="upcoming-type">{interviewTypeLabel(interview.type)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
