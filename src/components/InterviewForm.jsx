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
    <form className="interview-form" onSubmit={handleSubmit(submit)} noValidate>
      <label>
        Type
        <select {...register('type')}>
          {INTERVIEW_TYPES.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <label>
        Date and time *
        <input
          type="datetime-local"
          {...register('scheduled_at', { required: 'Pick a date and time' })}
          aria-invalid={!!errors.scheduled_at}
        />
        {errors.scheduled_at && <span className="field-error">{errors.scheduled_at.message}</span>}
      </label>
      <label className="full-width">
        Notes
        <textarea rows="2" {...register('notes')} placeholder="Who you'll meet, what to prepare..." />
      </label>

      {errors.root?.server && <p className="form-error full-width">{errors.root.server.message}</p>}

      <div className="form-actions full-width">
        <button type="button" className="button-secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
        <button type="submit" className="button-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
