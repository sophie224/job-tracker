import { useState } from 'react'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import Icon from './Icon'
import InterviewForm from './InterviewForm'

export default function InterviewItem({ interview, isPast, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li>
        <InterviewForm
          initialValues={interview}
          onSubmit={async (values) => {
            const result = await onUpdate(interview.id, values)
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
    <li
      className={`relative flex flex-col gap-2 before:absolute before:top-1.5 before:-left-[1.6rem] before:size-3 before:rounded-full before:border-2 before:border-surface ${
        isPast ? 'before:bg-line-strong' : 'before:bg-interview'
      }`}
    >
      <div className={`min-w-0 ${isPast ? 'opacity-60' : ''}`}>
        <span className="block text-sm font-semibold text-ink">
          {interviewTypeLabel(interview.type)}
        </span>
        <span className="flex items-center gap-2 text-sm text-muted tabular-nums">
          {formatDateTime(interview.scheduled_at)}
          {isPast && (
            <span className="rounded bg-sunken px-1.5 py-0.5 text-xs font-medium text-faint">Past</span>
          )}
        </span>
        {interview.notes && (
          <p className="mt-1 max-w-prose text-sm whitespace-pre-wrap text-ink-soft">{interview.notes}</p>
        )}
      </div>

      <div className="-ml-2.5 flex flex-wrap gap-1">
        <button className="btn-ghost" onClick={() => setEditing(true)}>
          <Icon name="pencil" />
          Edit
        </button>
        <ConfirmDeleteButton
          size="sm"
          onConfirm={() => onDelete(interview.id)}
          title="Delete this interview?"
          description={`The ${interviewTypeLabel(interview.type).toLowerCase()} interview on ${formatDateTime(
            interview.scheduled_at,
          )} will be deleted. You can't undo this.`}
          confirmLabel="Delete interview"
        />
      </div>
    </li>
  )
}
