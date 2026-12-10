import { useAuth } from '../hooks/useAuth'
import { isDemoUser } from '../utils/demo'
import Icon from './Icon'

export default function DemoBanner() {
  const { user } = useAuth()

  if (!isDemoUser(user)) return null

  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm text-ink-soft">
      <Icon name="briefcase" className="mt-0.5 size-4 text-accent" />
      <span>
        <strong className="font-semibold text-ink">You're exploring the demo account.</strong> Add, edit, drag
        and delete anything you like: the sample data resets every night.
      </span>
    </div>
  )
}
