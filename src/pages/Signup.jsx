import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import GoogleButton from '../components/GoogleButton'
import PageLoading from '../components/PageLoading'
import { errorText } from '../utils/errorText'
import { passwordProblem } from '../utils/password'
import { t } from '../i18n'

export default function Signup() {
  usePageTitle(t('auth.createAccount'))
  const { user, loading, signUp } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [checkEmail, setCheckEmail] = useState(false)

  if (loading) {
    return <PageLoading />
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  const headline = [t('auth.signup1'), t('auth.signup2'), t('auth.signup3')]

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)

    const problem = passwordProblem(password, confirmPassword)
    if (problem) {
      setError(problem)
      return
    }

    setSubmitting(true)
    const { data, error } = await signUp(email, password)
    setSubmitting(false)

    if (error) {
      setError(errorText(error))
      return
    }

    if (!data.session) {
      setCheckEmail(true)
    }
  }

  if (checkEmail) {
    return (
      <AuthLayout title={t('auth.checkEmail')} headline={headline} scene="job">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>
            {t('auth.confirmSent')} <strong>{email}</strong>
          </p>
          <Link to="/login" className="text-link">{t('auth.goToLogin')}</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title={t('auth.createAccount')} headline={headline} scene="job">
      <GoogleButton onError={setError} disabled={submitting} />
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
            autoComplete="new-password"
            required
          />
        </label>

        <label className="field">
          {t('auth.confirmPassword')}
          <input
            className="input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        {error && <p className="notice-error" role="alert">{error}</p>}

        <button type="submit" className="btn-primary btn-lg mt-1" disabled={submitting}>
          {submitting ? t('auth.creatingAccount') : t('auth.signUp')}
        </button>

        <p className="text-center text-sm text-muted">
          {t('privacy.signupNote')} <Link to="/privacy" className="text-link">{t('privacy.link')}</Link>
        </p>

        <p className="text-center text-ink">
          {t('auth.haveAccount')} <Link to="/login" className="text-link">{t('auth.logIn')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
