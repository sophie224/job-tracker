import { useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import DemoButton from '../components/DemoButton'
import HomeBoard from '../components/HomeBoard'
import HomeFeatures from '../components/HomeFeatures'
import HomeHero from '../components/HomeHero'
import Logo from '../components/Logo'
import PageLoading from '../components/PageLoading'
import PublicHeader from '../components/PublicHeader'
import Reveal from '../components/Reveal'
import { t } from '../i18n'

const SECTIONS = ['#how-it-works', '#features']

export default function Home() {
  usePageTitle()
  const { user, loading } = useAuth()
  const { hash, key } = useLocation()

  useEffect(() => {
    if (loading || !SECTIONS.includes(hash)) return
    document.querySelector(hash)?.scrollIntoView()
  }, [hash, key, loading])

  if (loading) {
    return <PageLoading />
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <>
      <PublicHeader />
      <main>
        <HomeHero />
        <HomeFeatures />
        <HomeBoard />

        <section className="bg-brand text-white">
          <Reveal className="shell flex flex-col items-start gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="headline text-[clamp(2.6rem,5vw,4rem)]">{t('home.demoTitle')}</h2>
              <p className="mt-2.5 text-xl">
                {t('home.demoText')}
              </p>
            </div>
            <DemoButton className="btn-ink btn-lg" />
          </Reveal>
        </section>
      </main>

      <footer className="bg-band text-band-ink">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <Logo />
          <nav className="flex flex-wrap gap-x-7 gap-y-2" aria-label={t('nav.footer')}>
            <Link to="/login" className="underline underline-offset-3">{t('nav.logIn')}</Link>
            <Link to="/signup" className="underline underline-offset-3">{t('nav.signUp')}</Link>
            <Link to="/privacy" className="underline underline-offset-3">{t('privacy.link')}</Link>
          </nav>
        </div>
      </footer>
    </>
  )
}
