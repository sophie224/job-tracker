import { Link } from 'react-router-dom'
import Logo from './Logo'

const LINK = 'py-2 text-base font-semibold text-band-ink hover:underline hover:underline-offset-4'

export default function PublicHeader() {
  return (
    <header className="border-b border-band-line bg-band">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3.5">
        <Link to="/" className="rounded-lg"><Logo /></Link>
        <nav className="flex items-center gap-5 sm:gap-8" aria-label="Main">
          <Link to="/#how-it-works" className={`${LINK} hidden md:inline`}>How it works</Link>
          <Link to="/#features" className={`${LINK} hidden md:inline`}>Features</Link>
          <Link to="/login" className={LINK}>Log in</Link>
          <Link to="/signup" className="btn-primary">Sign up</Link>
        </nav>
      </div>
    </header>
  )
}
