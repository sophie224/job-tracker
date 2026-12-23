import { useState } from 'react'
import { useDraft } from '../hooks/useDraft'
import InterviewForm from './InterviewForm'
import InterviewItem from './InterviewItem'
import { t } from '../i18n'

function heading(count) {
  return count === 0 ? t('interviews.title') : t('interviews.count', { count })
}

export default function InterviewList({ application, onAdd, onUpdate, onDelete, startAdding = false }) {
  const { interviews } = application
  const draft = useDraft(`interview-new-${application.id}`)
  const [adding, setAdding] = useState(() => startAdding || draft.read() !== null)
  const [now] = useState(() => Date.now())

  function closeForm() {
    draft.clear()
    setAdding(false)
  }

  async function handleAdd(values) {
    const result = await onAdd(values)
    if (!result.error) closeForm()
    return result
  }

  return (
    <section>
      <header className="mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <h2 className="section-title">{heading(interviews.length)}</h2>
        {!adding && <button className="btn-primary" onClick={() => setAdding(true)}>{t('interviews.add')}</button>}
      </header>

      {adding && (
        <div className="mb-7">
          <InterviewForm draft={draft} onSubmit={handleAdd} onCancel={closeForm} submitLabel={t('interviews.add')} />
        </div>
      )}

      {interviews.length === 0 && !adding && (
        <p className="text-muted">{t('interviews.empty')}</p>
      )}

      {interviews.length > 0 && (
        <ol className="flex flex-col gap-7.5">
          {interviews.map((interview) => (
            <InterviewItem
              key={interview.id}
              interview={interview}
              application={application}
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
