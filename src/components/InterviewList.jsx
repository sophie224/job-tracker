import { useState } from 'react'
import InterviewForm from './InterviewForm'
import InterviewItem from './InterviewItem'
import './InterviewList.css'

export default function InterviewList({ interviews, onAdd, onUpdate, onDelete }) {
  const [adding, setAdding] = useState(false)
  const [now] = useState(() => Date.now())

  async function handleAdd(values) {
    const result = await onAdd(values)
    if (!result.error) setAdding(false)
    return result
  }

  return (
    <section className="interview-list">
      <header className="interview-list-header">
        <h2>Interviews <span className="list-count">{interviews.length}</span></h2>
        {!adding && (
          <button className="button-primary" onClick={() => setAdding(true)}>
            + Add interview
          </button>
        )}
      </header>

      {adding && (
        <InterviewForm onSubmit={handleAdd} onCancel={() => setAdding(false)} submitLabel="Add interview" />
      )}

      {interviews.length === 0 && !adding ? (
        <p className="interview-empty">No interviews yet.</p>
      ) : (
        <ul className="interview-items">
          {interviews.map((interview) => (
            <InterviewItem
              key={interview.id}
              interview={interview}
              isPast={new Date(interview.scheduled_at).getTime() < now}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
