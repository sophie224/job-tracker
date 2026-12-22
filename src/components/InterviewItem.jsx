import { useState } from 'react'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime, formatDayAndTime, relativeDay } from '../utils/dateTime'
import CalendarLeaf from './CalendarLeaf'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import InterviewForm from './InterviewForm'

export default function InterviewItem({ interview, isPast, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const { id, type, scheduled_at, notes } = interview

  if (editing) {
    return (
      <li>
        <InterviewForm
          initialValues={interview}
          onSubmit={async (values) => {
            const result = await onUpdate(id, values)
            if (!result.error) setEditing(false)
            return result
          }}
          onCancel={() => setEditing(false)}
          submitLabel="Save interview"
        />
      </li>
    )
  }

  return (
    <li className="flex animate-rise gap-5">
      <CalendarLeaf date={scheduled_at} muted={isPast} />

      <div className="min-w-0">
        <h3 className="text-xl leading-tight font-bold">{interviewTypeLabel(type)}</h3>
        <p>{formatDayAndTime(scheduled_at)}, {isPast ? 'past' : relativeDay(scheduled_at).toLowerCase()}</p>
        {notes && <p className="mt-0.5 break-words whitespace-pre-wrap text-muted">{notes}</p>}

        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={() => setEditing(true)}>Edit</button>
          <ConfirmDeleteButton
            onConfirm={() => onDelete(id)}
            title="Delete this interview?"
            description={`The ${interviewTypeLabel(type).toLowerCase()} interview on ${formatDateTime(
              scheduled_at,
            )} will be deleted. You can't undo this.`}
            confirmLabel="Delete interview"
          />
        </div>
      </div>
    </li>
  )
}
