import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'
import Icon from './Icon'
import Logo from './Logo'

const LINKS = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/applications', label: 'Applications', icon: 'list' },
  { to: '/board', label: 'Board', icon: 'board' },
]

function linkClass({ isActive }) {
  return `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-white/10 text-white' : 'text-nav-ink hover:bg-white/5 hover:text-white'
  }`
}

export default function Navbar() {
  const { user, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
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
    <nav className="sticky top-0 z-20 flex flex-wrap items-center gap-x-4 gap-y-2 bg-nav px-4 py-3 text-white lg:h-screen lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-8 lg:px-4 lg:py-6">
      <Logo className="mr-auto lg:mr-0 lg:px-3" />

      <div className="order-last flex w-full gap-1 lg:order-none lg:flex-col">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
            <Icon name={link.icon} className="size-4 opacity-80" />
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3 lg:mt-auto lg:flex-col lg:items-stretch lg:gap-2 lg:border-t lg:border-white/10 lg:px-3 lg:pt-4">
        {user && <span className="hidden truncate text-xs text-nav-ink sm:block">{user.email}</span>}
        <button
          onClick={toggleTheme}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-nav-ink transition-colors hover:bg-white/10 hover:text-white"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          <span className="hidden lg:inline">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-60"
        >
          <Icon name="logout" />
          {loggingOut ? 'Logging out...' : 'Log out'}
        </button>
        {error && <span className="text-xs text-rejected">{error}</span>}
      </div>
    </nav>
  )
}
