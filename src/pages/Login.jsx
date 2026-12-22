import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageMessage from '../components/PageMessage'

export default function Login() {
  const { user, loading, signIn, signInAsDemo } = useAuth()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const from = location.state?.from?.pathname || '/'

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  if (user) {
    return <Navigate to={from} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    const { error } = await signIn(email, password)

    if (error) {
      setError(error.message)
    }
    setSubmitting(false)
  }

  async function handleDemo() {
    setSubmitting(true)
    setError(null)

    const { error } = await signInAsDemo()

    if (error) {
      setError(`The demo account isn't available right now (${error.message}).`)
    }
    setSubmitting(false)
  }

  return (
    <AuthLayout title="Log in">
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
            autoComplete="current-password"
            required
          />
        </label>

        <Link to="/forgot-password" className="-mt-1 self-end text-sm font-semibold text-accent hover:underline">
          Forgot password?
        </Link>

        {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{error}</p>}

        <button type="submit" className="btn-primary mt-2 py-2.5" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>

        <div className="flex items-center gap-3 text-xs text-faint" aria-hidden="true">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>

        <button type="button" className="btn-secondary py-2.5" onClick={handleDemo} disabled={submitting}>
          Explore the demo
        </button>
        <p className="-mt-2 text-center text-xs text-muted">
          Logs you in to a sample account with applications, interviews and stats. No sign-up needed.
        </p>

        <p className="text-center text-sm text-muted">
          No account yet? <Link to="/signup" className="font-semibold text-accent hover:underline">Sign up</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
