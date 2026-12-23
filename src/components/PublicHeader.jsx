import { Link } from 'react-router-dom'
import LanguageButton from './LanguageButton'
import Logo from './Logo'
import { t } from '../i18n'

const LINK = 'py-2 text-base font-semibold text-band-ink hover:underline hover:underline-offset-4'

export default function PublicHeader() {
  return (
    <header className="border-b border-band-line bg-band">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3.5">
        <Link to="/" className="rounded-lg"><Logo /></Link>
        <nav className="flex items-center gap-5 sm:gap-8" aria-label={t('nav.main')}>
          <Link to="/#how-it-works" className={`${LINK} hidden md:inline`}>{t('nav.howItWorks')}</Link>
          <Link to="/#features" className={`${LINK} hidden md:inline`}>{t('nav.features')}</Link>
          <LanguageButton />
          <Link to="/login" className={LINK}>{t('nav.logIn')}</Link>
          <Link to="/signup" className="btn-primary max-sm:hidden">{t('nav.signUp')}</Link>
        </nav>
      </div>
    </header>
  )
}
