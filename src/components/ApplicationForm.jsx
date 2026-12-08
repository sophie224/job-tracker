import { useForm } from 'react-hook-form'
import { STATUS_OPTIONS } from '../utils/statuses'
import './ApplicationForm.css'

const EMPTY_FORM = {
  company: '',
  position: '',
  status: 'wishlist',
  location: '',
  salary: '',
  job_url: '',
  applied_at: '',
  notes: '',
}

function toFormValues(initialValues = {}) {
  const values = { ...EMPTY_FORM }
  for (const key of Object.keys(EMPTY_FORM)) {
    if (initialValues[key] != null) values[key] = initialValues[key]
  }
  return values
}

function toDatabaseValues(form) {
  const values = {}
  for (const [key, value] of Object.entries(form)) {
    const trimmed = value.trim()
    values[key] = trimmed === '' ? null : trimmed
  }
  return values
}

function todayString() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

const rules = {
  company: {
    validate: (value) => value.trim() !== '' || 'Company is required',
    maxLength: { value: 100, message: 'Keep it under 100 characters' },
  },
  position: {
    validate: (value) => value.trim() !== '' || 'Position is required',
    maxLength: { value: 100, message: 'Keep it under 100 characters' },
  },
  job_url: {
    pattern: {
      value: /^https?:\/\/\S+$/i,
      message: 'Enter a full link starting with http:// or https://',
    },
  },
  applied_at: {
    validate: (value) => !value || value <= todayString() || "Date can't be in the future",
  },
}

export default function ApplicationForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: toFormValues(initialValues) })

  async function submit(form) {
    const { error } = await onSubmit(toDatabaseValues(form))
    if (error) setError('root.server', { message: error.message })
  }

  return (
    <form className="application-form" onSubmit={handleSubmit(submit)} noValidate>
      <label>
        Company *
        <input {...register('company', rules.company)} aria-invalid={!!errors.company} />
        {errors.company && <span className="field-error">{errors.company.message}</span>}
      </label>
      <label>
        Position *
        <input {...register('position', rules.position)} aria-invalid={!!errors.position} />
        {errors.position && <span className="field-error">{errors.position.message}</span>}
      </label>
      <label>
        Status
        <select {...register('status')}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <label>
        Applied on
        <input type="date" max={todayString()} {...register('applied_at', rules.applied_at)} aria-invalid={!!errors.applied_at} />
        {errors.applied_at && <span className="field-error">{errors.applied_at.message}</span>}
      </label>
      <label>
        Location
        <input {...register('location')} placeholder="Remote, Berlin..." />
      </label>
      <label>
        Salary
        <input {...register('salary')} placeholder="€50–60k" />
      </label>
      <label className="full-width">
        Job URL
        <input type="url" {...register('job_url', rules.job_url)} placeholder="https://..." aria-invalid={!!errors.job_url} />
        {errors.job_url && <span className="field-error">{errors.job_url.message}</span>}
      </label>
      <label className="full-width">
        Notes
        <textarea rows="3" {...register('notes')} />
      </label>

      {errors.root?.server && <p className="form-error full-width">{errors.root.server.message}</p>}

      <div className="form-actions full-width">
        {onCancel && (
          <button type="button" className="button-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="button-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
