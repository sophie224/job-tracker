import { useForm } from 'react-hook-form'
import { STATUS_OPTIONS } from '../utils/statuses'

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
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(submit)} noValidate>
      <label className="field">
        Company *
        <input className="input" {...register('company', rules.company)} aria-invalid={!!errors.company} />
        {errors.company && <span className="text-xs font-normal text-danger">{errors.company.message}</span>}
      </label>
      <label className="field">
        Position *
        <input className="input" {...register('position', rules.position)} aria-invalid={!!errors.position} />
        {errors.position && <span className="text-xs font-normal text-danger">{errors.position.message}</span>}
      </label>
      <label className="field">
        Status
        <select className="input" {...register('status')}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Applied on
        <input className="input" type="date" max={todayString()} {...register('applied_at', rules.applied_at)} aria-invalid={!!errors.applied_at} />
        {errors.applied_at && <span className="text-xs font-normal text-danger">{errors.applied_at.message}</span>}
      </label>
      <label className="field">
        Location
        <input className="input" {...register('location')} placeholder="Remote, Berlin..." />
      </label>
      <label className="field">
        Salary
        <input className="input" {...register('salary')} placeholder="€50–60k" />
      </label>
      <label className="field sm:col-span-2">
        Job URL
        <input className="input" type="url" {...register('job_url', rules.job_url)} placeholder="https://..." aria-invalid={!!errors.job_url} />
        {errors.job_url && <span className="text-xs font-normal text-danger">{errors.job_url.message}</span>}
      </label>
      <label className="field sm:col-span-2">
        Notes
        <textarea className="input" rows="3" {...register('notes')} />
      </label>

      {errors.root?.server && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger sm:col-span-2">{errors.root.server.message}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
