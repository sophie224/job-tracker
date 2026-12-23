import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import IdleGuard from './components/IdleGuard'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'
import ForgotPassword from './pages/ForgotPassword'
import Home from './pages/Home'
import Login from './pages/Login'
import Privacy from './pages/Privacy'
import ResetPassword from './pages/ResetPassword'
import Signup from './pages/Signup'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const ApplicationsList = lazy(() => import('./pages/ApplicationsList'))
const ApplicationDetail = lazy(() => import('./pages/ApplicationDetail'))
const Account = lazy(() => import('./pages/Account'))
const Board = lazy(() => import('./pages/Board'))

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <IdleGuard />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<ApplicationsList />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/board" element={<Board />} />
          <Route path="/account" element={<Account />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
