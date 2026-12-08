import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './Navbar.css'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState(null)

  async function handleLogout() {
    setLoggingOut(true)
    setError(null)

    const { error } = await signOut()

    if (error) {
      setError(error.message)
      setLoggingOut(false)
      return
    }

    navigate('/login', { replace: true })
  }

  return (
    <nav className="navbar">
      <span className="navbar-logo">Job Tracker</span>

      <div className="navbar-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/applications">Applications</NavLink>
        <NavLink to="/board">Board</NavLink>
      </div>

      <div className="navbar-user">
        {user && <span className="navbar-email">{user.email}</span>}
        <button onClick={handleLogout} disabled={loggingOut}>
          {loggingOut ? 'Logging out...' : 'Log out'}
        </button>
        {error && <span className="navbar-error">{error}</span>}
      </div>
    </nav>
  )
}
