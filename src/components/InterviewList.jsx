import { useState } from 'react'
import InterviewForm from './InterviewForm'
import InterviewItem from './InterviewItem'

export default function InterviewList({ interviews, onAdd, onUpdate, onDelete, startAdding = false }) {
  const [adding, setAdding] = useState(startAdding)
  const [now] = useState(() => Date.now())

  async function handleAdd(values) {
    const result = await onAdd(values)
    if (!result.error) setAdding(false)
    return result
  }

  return (
    <section className="panel p-5 sm:p-6">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-baseline gap-2 text-lg font-semibold">
          Interviews
          <span className="font-sans text-sm text-faint tabular-nums">{interviews.length}</span>
        </h2>
        {!adding && (
          <button className="btn-primary" onClick={() => setAdding(true)}>
            + Add interview
          </button>
        )}
      </header>

      {adding && (
        <div className="mb-4">
          <InterviewForm onSubmit={handleAdd} onCancel={() => setAdding(false)} submitLabel="Add interview" />
        </div>
      )}

      {interviews.length === 0 && !adding ? (
        <p className="text-sm text-faint">No interviews yet.</p>
      ) : (
        <ol className="relative flex flex-col gap-3 border-l-2 border-line pl-5">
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
