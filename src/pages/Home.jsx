import { useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import DemoButton from '../components/DemoButton'
import HomeBoard from '../components/HomeBoard'
import HomeFeatures from '../components/HomeFeatures'
import HomeHero from '../components/HomeHero'
import Logo from '../components/Logo'
import PageLoading from '../components/PageLoading'
import PublicHeader from '../components/PublicHeader'
import Reveal from '../components/Reveal'

const SECTIONS = ['#how-it-works', '#features']

export default function Home() {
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
              <h2 className="headline text-[clamp(2.6rem,5vw,4rem)]">Look around first.</h2>
              <p className="mt-2.5 text-xl">
                The demo is a sample account with applications and interviews in it. No sign-up needed.
              </p>
            </div>
            <DemoButton className="btn-ink btn-lg" />
          </Reveal>
        </section>
      </main>

      <footer className="bg-band text-band-ink">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <Logo />
          <nav className="flex gap-7" aria-label="Footer">
            <Link to="/login" className="underline underline-offset-3">Log in</Link>
            <Link to="/signup" className="underline underline-offset-3">Sign up</Link>
          </nav>
        </div>
      </footer>
    </>
  )
}
