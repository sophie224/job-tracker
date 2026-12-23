import { useAuth } from '../hooks/useAuth'
import { t } from '../i18n'
import { errorText } from '../utils/errorText'
import GoogleLogo from './GoogleLogo'

export default function GoogleButton({ onError, disabled, remember }) {
  const { signInWithGoogle } = useAuth()

  async function handleClick() {
    onError(null)
    const { error } = await signInWithGoogle(remember)
    if (error) onError(errorText(error))
  }

  return (
    <div className="mb-4 flex flex-col gap-4">
      <button type="button" className="btn-secondary btn-lg gap-3" onClick={handleClick} disabled={disabled}>
        <GoogleLogo />
        {t('auth.google')}
      </button>
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-line-strong" />
        {t('auth.or')}
        <span className="h-px flex-1 bg-line-strong" />
      </div>
    </div>
  )
}
