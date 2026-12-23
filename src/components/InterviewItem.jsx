import { useState } from 'react'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime, formatDayAndTime, relativeDay } from '../utils/dateTime'
import { useDraft } from '../hooks/useDraft'
import CalendarLeaf from './CalendarLeaf'
import CalendarLinks from './CalendarLinks'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import InterviewForm from './InterviewForm'
import { t } from '../i18n'

export default function InterviewItem({ interview, application, isPast, onUpdate, onDelete }) {
  const { id, type, scheduled_at, notes } = interview
  const draft = useDraft(`interview-${id}`)
  const [editing, setEditing] = useState(() => draft.read() !== null)

  function closeForm() {
    draft.clear()
    setEditing(false)
  }

  if (editing) {
    return (
      <li>
        <InterviewForm
          initialValues={interview}
          draft={draft}
          onSubmit={async (values) => {
            const result = await onUpdate(id, values)
            if (!result.error) closeForm()
            return result
          }}
          onCancel={closeForm}
          submitLabel={t('interviews.save')}
        />
      </li>
    )
  }

  return (
    <li className="flex animate-rise gap-5">
      <CalendarLeaf date={scheduled_at} muted={isPast} />

      <div className="min-w-0">
        <h3 className="text-xl leading-tight font-bold">{interviewTypeLabel(type)}</h3>
        <p>{formatDayAndTime(scheduled_at)}, {isPast ? t('day.past').toLowerCase() : relativeDay(scheduled_at).toLowerCase()}</p>
        {notes && <p className="mt-0.5 break-words whitespace-pre-wrap text-muted">{notes}</p>}

        {!isPast && <CalendarLinks interview={interview} application={application} />}

        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={() => setEditing(true)}>{t('common.edit')}</button>
          <ConfirmDeleteButton
            onConfirm={() => onDelete(id)}
            title={t('interviews.deleteTitle')}
            description={t('interviews.deleteText', {
              type: interviewTypeLabel(type),
              date: formatDateTime(scheduled_at),
            })}
            confirmLabel={t('interviews.delete')}
          />
        </div>
      </div>
    </li>
  )
}
