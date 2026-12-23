import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'

export function useLogout() {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState(null)

  async function logOut() {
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

  return { logOut, loggingOut, error }
}
