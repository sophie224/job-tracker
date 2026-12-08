import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageMessage from '../components/PageMessage'

const MIN_PASSWORD_LENGTH = 6

export default function Signup() {
  const { user, loading, signUp } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [checkEmail, setCheckEmail] = useState(false)

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`)
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    const { data, error } = await signUp(email, password)
    setSubmitting(false)

    if (error) {
      setError(error.message)
      return
    }

    if (!data.session) {
      setCheckEmail(true)
    }
  }

  if (checkEmail) {
    return (
      <AuthLayout title="Check your email">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>
            We sent a confirmation link to <strong>{email}</strong>. Click it, then
            come back and log in.
          </p>
          <Link to="/login" className="font-semibold text-accent hover:underline">Go to login</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Create your account">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="field">
          Email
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
          Password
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
          Confirm password
          <input
            className="input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{error}</p>}

        <button type="submit" className="btn-primary mt-2 py-2.5" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Sign up'}
        </button>

        <p className="text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="font-semibold text-accent hover:underline">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
