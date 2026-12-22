import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth()

  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    const { error } = await requestPasswordReset(email)

    if (error) {
      setError(error.message)
    } else {
      setSent(true)
    }
    setSubmitting(false)
  }

  if (sent) {
    return (
      <AuthLayout title="Check your email">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>
            If there's an account for <strong>{email}</strong>, we sent it a link to set a new password.
            It can take a few minutes, so check your spam folder too.
          </p>
          <button type="button" className="btn-secondary py-2.5" onClick={() => setSent(false)}>
            Try a different email
          </button>
          <Link to="/login" className="text-center text-sm font-semibold text-accent hover:underline">Back to login</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Forgot your password?">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="-mt-3 text-sm text-muted">
          Enter the email you signed up with and we'll send you a link to set a new password.
        </p>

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

        {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">{error}</p>}

        <button type="submit" className="btn-primary mt-2 py-2.5" disabled={submitting}>
          {submitting ? 'Sending link...' : 'Send reset link'}
        </button>

        <Link to="/login" className="text-center text-sm font-semibold text-accent hover:underline">Back to login</Link>
      </form>
    </AuthLayout>
  )
}
