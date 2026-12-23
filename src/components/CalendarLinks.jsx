import { t } from '../i18n'
import { calendarFile, googleCalendarUrl } from '../utils/calendar'

export default function CalendarLinks({ interview, application }) {
  const pageLink = `${window.location.origin}/applications/${application.id}`

  function downloadFile() {
    const file = new Blob([calendarFile(interview, application, pageLink)], { type: 'text/calendar' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'interview.ics'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  }

  return (
    <p className="mt-2 flex flex-wrap gap-x-3 text-sm">
      <span className="text-muted">{t('calendar.add')}</span>
      <a href={googleCalendarUrl(interview, application, pageLink)} target="_blank" rel="noreferrer" className="text-link">
        {t('calendar.google')}
      </a>
      <button type="button" onClick={downloadFile} className="cursor-pointer text-link">
        {t('calendar.file')}
      </button>
    </p>
  )
}
