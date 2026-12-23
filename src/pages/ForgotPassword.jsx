import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import { errorText } from '../utils/errorText'
import { t } from '../i18n'

export default function ForgotPassword() {
  usePageTitle(t('auth.forgotTitle'))
  const { requestPasswordReset } = useAuth()

  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [sent, setSent] = useState(false)

  const headline = [t('auth.forgot1'), t('auth.forgot2'), t('auth.forgot3')]

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    const { error } = await requestPasswordReset(email)

    if (error) {
      setError(errorText(error))
    } else {
      setSent(true)
    }
    setSubmitting(false)
  }

  if (sent) {
    return (
      <AuthLayout title={t('auth.checkEmail')} headline={headline} scene="mail">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>
            {t('auth.resetSent')} <strong>{email}</strong>
          </p>
          <button type="button" className="btn-secondary btn-lg" onClick={() => setSent(false)}>
            {t('auth.differentEmail')}
          </button>
          <Link to="/login" className="text-center text-sm text-link">{t('auth.backToLogin')}</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title={t('auth.forgotTitle')} headline={headline} scene="mail">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="-mt-1 text-sm text-muted">
          {t('auth.forgotText')}
        </p>

        <label className="field">
          {t('auth.email')}
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>

        {error && <p className="notice-error" role="alert">{error}</p>}

        <button type="submit" className="btn-primary btn-lg mt-1" disabled={submitting}>
          {submitting ? t('auth.sendingLink') : t('auth.sendLink')}
        </button>

        <Link to="/login" className="text-center text-sm text-link">{t('auth.backToLogin')}</Link>
      </form>
    </AuthLayout>
  )
}
