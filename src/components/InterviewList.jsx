import { useState } from 'react'
import InterviewForm from './InterviewForm'
import InterviewItem from './InterviewItem'

function heading(count) {
  if (count === 0) return 'Interviews'
  return `${count} ${count === 1 ? 'interview' : 'interviews'}`
}

export default function InterviewList({ interviews, onAdd, onUpdate, onDelete, startAdding = false }) {
  const [adding, setAdding] = useState(startAdding)
  const [now] = useState(() => Date.now())

  async function handleAdd(values) {
    const result = await onAdd(values)
    if (!result.error) setAdding(false)
    return result
  }

  return (
    <section>
      <header className="mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <h2 className="section-title">{heading(interviews.length)}</h2>
        {!adding && <button className="btn-primary" onClick={() => setAdding(true)}>Add interview</button>}
      </header>

      {adding && (
        <div className="mb-7">
          <InterviewForm onSubmit={handleAdd} onCancel={() => setAdding(false)} submitLabel="Add interview" />
        </div>
      )}

      {interviews.length === 0 && !adding && (
        <p className="text-muted">No interviews yet. Add one when a company gets back to you.</p>
      )}

      {interviews.length > 0 && (
        <ol className="flex flex-col gap-7.5">
          {interviews.map((interview) => (
            <InterviewItem
              key={interview.id}
              interview={interview}
              isPast={new Date(interview.scheduled_at).getTime() < now}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </ol>
      )}
    </section>
  )
}
