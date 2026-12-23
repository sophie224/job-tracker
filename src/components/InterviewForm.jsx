import { useForm, useWatch } from 'react-hook-form'
import DateInput from './DateInput'
import { INTERVIEW_TYPES, interviewTypeLabel } from '../utils/interviewTypes'
import { fromDateTimeLocal, toDateTimeLocal } from '../utils/dateTime'
import { t } from '../i18n'

export default function InterviewForm({ initialValues, draft, onSubmit, onCancel, submitLabel }) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      type: initialValues?.type ?? 'phone_screen',
      scheduled_at: toDateTimeLocal(initialValues?.scheduled_at),
      notes: initialValues?.notes ?? '',
      ...draft.read(),
    },
  })

  const scheduledAt = useWatch({ control, name: 'scheduled_at' })

  async function submit(form) {
    const { error } = await onSubmit({
      type: form.type,
      scheduled_at: fromDateTimeLocal(form.scheduled_at),
      notes: form.notes.trim() || null,
    })
    if (error) setError('root.server', { message: error.message })
  }

  return (
    <form
      className="grid gap-4 rounded-lg bg-sunken p-5 sm:grid-cols-2"
      onSubmit={handleSubmit(submit)}
      onChange={() => draft.save(getValues())}
      noValidate
    >
      <label className="field">
        {t('interviews.type')}
        <select className="input" {...register('type')}>
          {INTERVIEW_TYPES.map((type) => (
            <option key={type} value={type}>{interviewTypeLabel(type)}</option>
          ))}
        </select>
      </label>
      <label className="field">
        {t('interviews.when')} *
        <DateInput
          type="datetime-local"
          empty={!scheduledAt}
          {...register('scheduled_at', { required: t('interviews.whenRequired') })}
          aria-invalid={!!errors.scheduled_at}
        />
        {errors.scheduled_at && <span className="text-xs font-normal text-danger">{errors.scheduled_at.message}</span>}
      </label>
      <label className="field sm:col-span-2">
        {t('common.notes')}
        <textarea className="input" rows="2" {...register('notes')} placeholder={t('interviews.notesHint')} />
      </label>

      {errors.root?.server && <p className="notice-error sm:col-span-2">{errors.root.server.message}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
          {t('common.cancel')}
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? t('common.saving') : submitLabel}
        </button>
      </div>
    </form>
  )
}
