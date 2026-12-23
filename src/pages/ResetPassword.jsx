import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageLoading from '../components/PageLoading'
import { errorText } from '../utils/errorText'
import { isDemoUser } from '../utils/demo'
import { passwordProblem } from '../utils/password'
import { t } from '../i18n'

export default function ResetPassword() {
  usePageTitle(t('auth.resetTitle'))
  const { user, loading, updatePassword } = useAuth()
  const { hash } = useLocation()
  const navigate = useNavigate()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const linkFailed = new URLSearchParams(hash.slice(1)).has('error')

  const headline = [t('auth.reset1'), t('auth.reset2'), t('auth.reset3')]

  if (loading) {
    return <PageLoading />
  }

  if (linkFailed || !user) {
    return (
      <AuthLayout title={t('auth.linkFailed')} headline={headline} scene="mail">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>{t('auth.linkFailedText')}</p>
          <Link to="/forgot-password" className="btn-primary btn-lg">{t('auth.newLink')}</Link>
          <Link to="/login" className="text-center text-sm text-link">{t('auth.backToLogin')}</Link>
        </div>
      </AuthLayout>
    )
  }

  if (isDemoUser(user)) {
    return <Navigate to="/dashboard" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)

    const problem = passwordProblem(password, confirmPassword)
    if (problem) {
      setError(problem)
      return
    }

    setSubmitting(true)
    const { error } = await updatePassword(password)
    setSubmitting(false)

    if (error) {
      setError(errorText(error))
      return
    }
    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthLayout title={t('auth.resetTitle')} headline={headline} scene="mail">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="-mt-1 text-sm text-muted">{t('auth.resetFor', { email: user.email })}</p>

        <label className="field">
          {t('auth.newPassword')}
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
          {t('auth.confirmNewPassword')}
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
          {submitting ? t('common.saving') : t('auth.savePassword')}
        </button>
      </form>
    </AuthLayout>
  )
}
