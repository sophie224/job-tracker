import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'
import PageMessage from '../components/PageMessage'
import { passwordProblem } from '../utils/password'

const HEADLINE = ['Start with', 'one job', 'you like.']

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
      <AuthLayout title="Check your email" headline={HEADLINE} scene="job">
        <div className="flex flex-col gap-4 text-ink-soft">
          <p>
            We sent a confirmation link to <strong>{email}</strong>. Click it, then
            come back and log in.
          </p>
          <Link to="/login" className="text-link">Go to login</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Create your account" headline={HEADLINE} scene="job">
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

        {error && <p className="notice-error" role="alert">{error}</p>}

        <button type="submit" className="btn-primary btn-lg mt-1" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Sign up'}
        </button>

        <p className="text-center text-ink">
          Already have an account? <Link to="/login" className="text-link">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
