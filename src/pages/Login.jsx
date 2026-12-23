import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import GoogleButton from '../components/GoogleButton'
import PageLoading from '../components/PageLoading'
import RememberCheckbox from '../components/RememberCheckbox'
import { errorText } from '../utils/errorText'
import { oauthErrorKey } from '../utils/oauthError'
import { wasIdleLogout } from '../utils/sessionMarks'
import { t } from '../i18n'

export default function Login() {
  usePageTitle(t('auth.logIn'))
  const { user, loading, signIn, signInAsDemo } = useAuth()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(() => {
    const key = oauthErrorKey(location.hash)
    return key && t(key)
  })

  const from = location.state?.from?.pathname || '/dashboard'

  if (loading) {
    return <PageLoading />
  }

  if (user) {
    return <Navigate to={from} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    const { error } = await signIn(email, password, remember)

    if (error) {
      setError(errorText(error))
    }
    setSubmitting(false)
  }

  async function handleDemo() {
    setSubmitting(true)
    setError(null)

    const { error } = await signInAsDemo()

    if (error) {
      setError(t('demo.unavailable', { message: error.message }))
    }
    setSubmitting(false)
  }

  return (
    <AuthLayout title={t('auth.logIn')} headline={[t('auth.login1'), t('auth.login2'), t('auth.login3')]} scene="cv">
      {wasIdleLogout() && !submitting && !error && (
        <p className="mb-5 rounded-lg bg-sunken px-3.5 py-2.5" role="status">{t('auth.idleLogout')}</p>
      )}
      <RememberCheckbox checked={remember} onChange={setRemember} />
      <GoogleButton onError={setError} disabled={submitting} remember={remember} />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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

        <label className="field">
          {t('auth.password')}
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <Link to="/forgot-password" className="-mt-1 self-end text-sm text-link">
          {t('auth.forgotLink')}
        </Link>

        {error && <p className="notice-error" role="alert">{error}</p>}

        <button type="submit" className="btn-primary btn-lg mt-1" disabled={submitting}>
          {submitting ? t('auth.loggingIn') : t('auth.logIn')}
        </button>

        <button type="button" className="btn-secondary btn-lg" onClick={handleDemo} disabled={submitting}>
          {t('demo.open')}
        </button>
        <p className="-mt-2 text-center text-sm text-muted">
          {t('demo.hint')}
        </p>

        <p className="text-center text-ink">
          {t('auth.noAccount')} <Link to="/signup" className="text-link">{t('auth.signUp')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
