import { useForm, useWatch } from 'react-hook-form'
import DateInput from './DateInput'
import { STATUSES, statusLabel } from '../utils/statuses'
import { withAppliedDate } from '../utils/appliedDate'
import { toDateString } from '../utils/dateTime'
import { t } from '../i18n'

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

function buildRules() {
  return {
    company: {
      validate: (value) => value.trim() !== '' || t('form.companyRequired'),
      maxLength: { value: 100, message: t('form.tooLong') },
    },
    position: {
      validate: (value) => value.trim() !== '' || t('form.positionRequired'),
      maxLength: { value: 100, message: t('form.tooLong') },
    },
    job_url: {
      pattern: {
        value: /^https?:\/\/\S+$/i,
        message: t('form.badUrl'),
      },
    },
    applied_at: {
      validate: (value) => !value || value <= toDateString() || t('form.futureDate'),
    },
  }
}

export default function ApplicationForm({ initialValues, draft, onSubmit, onCancel, submitLabel }) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { ...toFormValues(initialValues), ...draft.read() } })

  const rules = buildRules()
  const appliedAt = useWatch({ control, name: 'applied_at' })

  function fillAppliedDate(event) {
    const current = { applied_at: getValues('applied_at') }
    const { applied_at } = withAppliedDate(current, { status: event.target.value })
    if (applied_at) setValue('applied_at', applied_at)
  }

  async function submit(form) {
    const { error } = await onSubmit(toDatabaseValues(form))
    if (error) setError('root.server', { message: error.message })
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(submit)} onChange={() => draft.save(getValues())} noValidate>
      <label className="field">
        {t('form.company')} *
        <input className="input" {...register('company', rules.company)} aria-invalid={!!errors.company} />
        {errors.company && <span className="text-xs font-normal text-danger">{errors.company.message}</span>}
      </label>
      <label className="field">
        {t('form.position')} *
        <input className="input" {...register('position', rules.position)} aria-invalid={!!errors.position} />
        {errors.position && <span className="text-xs font-normal text-danger">{errors.position.message}</span>}
      </label>
      <label className="field">
        {t('status.label')}
        <select className="input" {...register('status', { onChange: fillAppliedDate })}>
          {STATUSES.map((status) => (
            <option key={status} value={status}>{statusLabel(status)}</option>
          ))}
        </select>
      </label>
      <label className="field">
        {t('form.appliedOn')}
        <DateInput empty={!appliedAt} max={toDateString()} {...register('applied_at', rules.applied_at)} aria-invalid={!!errors.applied_at} />
        {errors.applied_at && <span className="text-xs font-normal text-danger">{errors.applied_at.message}</span>}
      </label>
      <label className="field">
        {t('form.location')}
        <input className="input" {...register('location')} placeholder={t('form.locationHint')} />
      </label>
      <label className="field">
        {t('form.salary')}
        <input className="input" {...register('salary')} placeholder="€50–60k" />
      </label>
      <label className="field sm:col-span-2">
        {t('form.jobUrl')}
        <input className="input" type="url" {...register('job_url', rules.job_url)} placeholder="https://..." aria-invalid={!!errors.job_url} />
        {errors.job_url && <span className="text-xs font-normal text-danger">{errors.job_url.message}</span>}
      </label>
      <label className="field sm:col-span-2">
        {t('common.notes')}
        <textarea className="input" rows="3" {...register('notes')} />
      </label>

      {errors.root?.server && <p className="notice-error sm:col-span-2">{errors.root.server.message}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
            {t('common.cancel')}
          </button>
        )}
        <button type="submit" className="btn-primary px-7" disabled={isSubmitting}>
          {isSubmitting ? t('common.saving') : submitLabel}
        </button>
      </div>
    </form>
  )
}
