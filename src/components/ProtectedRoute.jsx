import { Suspense } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from './Navbar'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p>Loading...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <>
      <Navbar />
      <main className="page">
        <Suspense fallback={<p className="page-loading">Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}
