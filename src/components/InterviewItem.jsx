import { useState } from 'react'
import { interviewTypeLabel } from '../utils/interviewTypes'
import { formatDateTime } from '../utils/dateTime'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import InterviewForm from './InterviewForm'

export default function InterviewItem({ interview, isPast, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="interview-item">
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
    <li className={`interview-item${isPast ? ' interview-past' : ''}`}>
      <div className="interview-main">
        <span className="interview-type">{interviewTypeLabel(interview.type)}</span>
        <span className="interview-date">
          {formatDateTime(interview.scheduled_at)}
          {isPast && <span className="interview-past-label">Past</span>}
        </span>
        {interview.notes && <p className="interview-notes">{interview.notes}</p>}
      </div>

      <div className="interview-actions">
        <button className="button-secondary" onClick={() => setEditing(true)}>Edit</button>
        <ConfirmDeleteButton onConfirm={() => onDelete(interview.id)} />
      </div>
    </li>
  )
}
