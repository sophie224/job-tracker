import { useAuth } from '../hooks/useAuth'
import { isDemoUser } from '../utils/demo'

export default function DemoBanner() {
  const { user } = useAuth()

  if (!isDemoUser(user)) return null

  return (
    <div className="bg-paper text-band">
      <p className="shell py-2.5 text-sm">
        <strong className="font-bold">You're exploring the demo account.</strong> Add, edit, drag and
        delete anything you like: the sample data resets every night.
      </p>
    </div>
  )
}
