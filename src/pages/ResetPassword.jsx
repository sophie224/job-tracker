import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageMessage from '../components/PageMessage'
import { isDemoUser } from '../utils/demo'
import { passwordProblem } from '../utils/password'

const HEADLINE = ['New password,', 'same job', 'hunt.']

export default function ResetPassword() {
  const { user, loading, updatePassword } = useAuth()
  const { hash } = useLocation()
  const navigate = useNavigate()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const linkFailed = new URLSearchParams(hash.slice(1)).has('error')

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  if (linkFailed || !user) {
    return (
      <AuthLayout title="This link doesn't work" headline={HEADLINE} scene="mail">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>Password reset links work once and expire after a while. Request a new one to continue.</p>
          <Link to="/forgot-password" className="btn-primary btn-lg">Get a new link</Link>
          <Link to="/login" className="text-center text-sm text-link">Back to login</Link>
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
      setError(error.message)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthLayout title="Set a new password" headline={HEADLINE} scene="mail">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="-mt-1 text-sm text-muted">For {user.email}</p>

        <label className="field">
          New password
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
          Confirm new password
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
          {submitting ? 'Saving...' : 'Save new password'}
        </button>
      </form>
    </AuthLayout>
  )
}
