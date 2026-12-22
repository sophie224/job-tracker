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
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DemoBanner />
      <main className="flex flex-1 flex-col">
        <Suspense fallback={<PageMessage>Loading...</PageMessage>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
