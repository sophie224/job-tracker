import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useLogout } from '../hooks/useLogout'
import { useTheme } from '../hooks/useTheme'
import Icon from './Icon'
import LanguageButton from './LanguageButton'
import Logo from './Logo'
import { t } from '../i18n'

const LINKS = [
  { to: '/dashboard', label: 'nav.dashboard' },
  { to: '/applications', label: 'nav.applications' },
  { to: '/board', label: 'nav.board' },
]

function linkClass({ isActive }) {
  return `relative py-2 text-base font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-1 after:origin-left after:transition-[scale,background-color] after:duration-300 after:ease-glide ${
    isActive ? 'after:bg-coral' : 'after:scale-x-0 after:bg-band-line-strong hover:after:scale-x-100'
  }`
}

export default function Navbar() {
  const { user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { logOut, loggingOut, error } = useLogout()

  return (
    <header className="border-b border-band-line bg-band text-band-ink">
      <div className="shell flex flex-wrap items-center gap-x-8 gap-y-1 py-3.5">
        <Link to="/dashboard" className="mr-auto rounded-lg" aria-label={t('nav.home')}>
          <Logo className="max-sm:text-xl" />
        </Link>

        <nav className="flex gap-6 max-md:order-last max-md:w-full lg:gap-8" aria-label={t('nav.main')}>
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>{t(link.label)}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <Link to="/account" className="mr-2 max-w-56 truncate rounded-lg text-sm text-band-muted hover:underline hover:underline-offset-4 max-lg:hidden">
            {user.email}
          </Link>
          <LanguageButton />
          <button
            type="button"
            onClick={toggleTheme}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-band-soft"
            aria-label={theme === 'dark' ? t('nav.lightMode') : t('nav.darkMode')}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="size-5" />
          </button>
          <Link
            to="/account"
            className="flex size-11 items-center justify-center rounded-lg hover:bg-band-soft lg:hidden"
            aria-label={t('account.title')}
          >
            <Icon name="user" className="size-5" />
          </Link>
          <button type="button" onClick={logOut} disabled={loggingOut} className="btn-band max-sm:hidden">
            {loggingOut ? t('nav.loggingOut') : t('nav.logOut')}
          </button>
        </div>
        {error && <p className="notice-error w-full" role="alert">{error}</p>}
      </div>
    </header>
  )
}
