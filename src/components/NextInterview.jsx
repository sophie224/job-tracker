import { Link } from 'react-router-dom'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { relativeDay } from '../utils/dateTime'
import CalendarPage from './CalendarPage'

export default function NextInterview({ interview, loading, error }) {
  if (interview) {
    const { application, scheduled_at, type } = interview
    return (
      <CalendarPage date={scheduled_at}>
        <Link to={`/applications/${application.id}`} className="font-bold underline underline-offset-3">
          {application.position} at {application.company}
        </Link>
        <p>{interviewTypeLabel(type)}. {relativeDay(scheduled_at)}.</p>
      </CalendarPage>
    )
  }

  return (
    <CalendarPage date={new Date()} circled={false}>
      {loading && <p>Loading...</p>}
      {error && <p>Couldn't load interviews: {error}</p>}
      {!loading && !error && <p>Nothing scheduled. Add an interview on an application's page.</p>}
    </CalendarPage>
  )
}
