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

  const from = location.state?.from?.pathname || '/dashboard'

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
    <AuthLayout title="Log in" headline={['Pick up', 'where you', 'left off.']} scene="cv">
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

        <Link to="/forgot-password" className="-mt-1 self-end text-sm text-link">
          Forgot password?
        </Link>

        {error && <p className="notice-error" role="alert">{error}</p>}

        <button type="submit" className="btn-primary btn-lg mt-1" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>

        <button type="button" className="btn-secondary btn-lg" onClick={handleDemo} disabled={submitting}>
          Explore the demo
        </button>
        <p className="-mt-2 text-center text-sm text-muted">
          Opens a sample account. No sign-up needed.
        </p>

        <p className="text-center text-ink">
          No account yet? <Link to="/signup" className="text-link">Sign up</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
