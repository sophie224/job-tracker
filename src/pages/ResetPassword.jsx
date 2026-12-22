import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageMessage from '../components/PageMessage'
import { isDemoUser } from '../utils/demo'
import { passwordProblem } from '../utils/password'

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
      <AuthLayout title="This link doesn't work">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>Password reset links work once and expire after a while. Request a new one to continue.</p>
          <Link to="/forgot-password" className="btn-primary py-2.5">Get a new link</Link>
          <Link to="/login" className="text-center text-sm font-semibold text-accent hover:underline">Back to login</Link>
        </div>
      </AuthLayout>
    )
  }

  if (isDemoUser(user)) {
    return <Navigate to="/" replace />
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
    navigate('/', { replace: true })
  }

  return (
    <AuthLayout title="Set a new password">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="-mt-3 text-sm text-muted">For {user.email}</p>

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

        {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">{error}</p>}

        <button type="submit" className="btn-primary mt-2 py-2.5" disabled={submitting}>
          {submitting ? 'Saving...' : 'Save new password'}
        </button>
      </form>
    </AuthLayout>
  )
}
