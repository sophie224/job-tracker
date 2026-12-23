import { useAuth } from '../hooks/useAuth'
import IdleWarning from './IdleWarning'

export default function IdleGuard() {
  const { user, loading } = useAuth()
  if (loading || !user) return null
  return <IdleWarning key={user.id} />
}
