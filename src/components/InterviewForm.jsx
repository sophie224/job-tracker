import { useForm } from 'react-hook-form'
import { INTERVIEW_TYPES } from '../utils/interviewTypes'
import { fromDateTimeLocal, toDateTimeLocal } from '../utils/dateTime'

export default function InterviewForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      type: initialValues?.type ?? 'phone_screen',
      scheduled_at: toDateTimeLocal(initialValues?.scheduled_at),
      notes: initialValues?.notes ?? '',
    },
  })

  async function submit(form) {
    const { error } = await onSubmit({
      type: form.type,
      scheduled_at: fromDateTimeLocal(form.scheduled_at),
      notes: form.notes.trim() || null,
    })
    if (error) setError('root.server', { message: error.message })
  }

  return (
    <form className="grid gap-4 rounded-xl border border-line bg-sunken p-4 sm:grid-cols-2" onSubmit={handleSubmit(submit)} noValidate>
      <label className="field">
        Type
        <select className="input" {...register('type')}>
          {INTERVIEW_TYPES.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Date and time *
        <input
          className="input"
          type="datetime-local"
          {...register('scheduled_at', { required: 'Pick a date and time' })}
          aria-invalid={!!errors.scheduled_at}
        />
        {errors.scheduled_at && <span className="text-xs font-normal text-danger">{errors.scheduled_at.message}</span>}
      </label>
      <label className="field sm:col-span-2">
        Notes
        <textarea className="input" rows="2" {...register('notes')} placeholder="Who you'll meet, what to prepare..." />
      </label>

      {errors.root?.server && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger sm:col-span-2">{errors.root.server.message}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
