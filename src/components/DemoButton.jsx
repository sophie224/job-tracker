import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { t } from '../i18n'

export default function DemoButton({ className }) {
  const { signInAsDemo } = useAuth()
  const [opening, setOpening] = useState(false)
  const [error, setError] = useState(null)

  async function handleClick() {
    setOpening(true)
    setError(null)

    const { error } = await signInAsDemo()

    if (error) {
      setError(t('demo.unavailable', { message: error.message }))
      setOpening(false)
    }
  }

  return (
    <span className="flex flex-col gap-2">
      <button type="button" className={className} onClick={handleClick} disabled={opening}>
        {opening ? t('demo.opening') : t('demo.open')}
      </button>
      {error && <span className="notice-error max-w-sm" role="alert">{error}</span>}
    </span>
  )
}
