import { Suspense } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import DemoBanner from './DemoBanner'
import Navbar from './Navbar'
import PageMessage from './PageMessage'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <PageMessage>Loading...</PageMessage>
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr] lg:bg-[linear-gradient(to_right,var(--c-nav)_15rem,transparent_15rem)]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <DemoBanner />
        <Suspense fallback={<PageMessage>Loading...</PageMessage>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
