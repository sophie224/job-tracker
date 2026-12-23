import { useAuth } from '../hooks/useAuth'
import { useIdleTimer } from '../hooks/useIdleTimer'
import { t } from '../i18n'
import Modal from './Modal'

export default function IdleWarning() {
  const { user, signOutIdle } = useAuth()
  const { secondsLeft, stay } = useIdleTimer(user.last_sign_in_at, signOutIdle)

  return (
    <Modal open={secondsLeft !== null} onClose={stay} title={t('idle.title')} size="sm">
      <p className="text-ink-soft">{t('idle.text')}</p>
      <p className="mt-3 text-xl font-bold tabular-nums" role="timer">
        {t('idle.secondsLeft', { seconds: secondsLeft ?? '' })}
      </p>
      <div className="mt-6 flex justify-end">
        <button type="button" className="btn-primary btn-lg" onClick={stay} autoFocus>
          {t('idle.stay')}
        </button>
      </div>
    </Modal>
  )
}
