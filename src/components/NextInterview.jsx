import { Link } from 'react-router-dom'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { relativeDay } from '../utils/dateTime'
import CalendarPage from './CalendarPage'
import { t } from '../i18n'

export default function NextInterview({ interview, loading, error }) {
  if (interview) {
    const { application, scheduled_at, type } = interview
    return (
      <CalendarPage date={scheduled_at}>
        <Link to={`/applications/${application.id}`} className="font-bold underline underline-offset-3">
          {t('applications.positionAt', application)}
        </Link>
        <p>{interviewTypeLabel(type)}. {relativeDay(scheduled_at)}.</p>
      </CalendarPage>
    )
  }

  return (
    <CalendarPage date={new Date()} circled={false}>
      {loading && <p>{t('common.loading')}</p>}
      {error && <p>{t('interviews.loadError', { message: error })}</p>}
      {!loading && !error && <p>{t('interviews.nothing')}</p>}
    </CalendarPage>
  )
}
