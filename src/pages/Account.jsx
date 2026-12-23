import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useDeleteAccount } from '../hooks/useDeleteAccount'
import { useLogout } from '../hooks/useLogout'
import { usePageTitle } from '../hooks/usePageTitle'
import Band from '../components/Band'
import ConfirmDeleteButton from '../components/ConfirmDeleteButton'
import PageHeader from '../components/PageHeader'
import { t } from '../i18n'
import { isDemoUser } from '../utils/demo'

export default function Account() {
  usePageTitle(t('account.title'))
  const { user } = useAuth()
  const { logOut, loggingOut, error } = useLogout()
  const { deleteAccount } = useDeleteAccount()
  const navigate = useNavigate()

  async function handleDelete() {
    const result = await deleteAccount(user.id)
    if (!result.error) navigate('/', { replace: true })
    return result
  }

  return (
    <>
      <Band>
        <PageHeader title={t('account.title')} description={t('account.signedInAs', { email: user.email })}>
          <button type="button" onClick={logOut} disabled={loggingOut} className="btn-band btn-lg">
            {loggingOut ? t('nav.loggingOut') : t('nav.logOut')}
          </button>
        </PageHeader>
        {error && <p className="notice-error mt-5" role="alert">{error}</p>}
      </Band>

      <div className="shell flex flex-col items-start gap-10 py-12">
        <section>
          <h2 className="section-title">{t('account.deleteTitle')}</h2>
          {isDemoUser(user) ? (
            <p className="mt-2.5 text-muted">{t('account.demo')}</p>
          ) : (
            <>
              <p className="mt-2.5 mb-5 max-w-prose text-muted">{t('account.deleteText')}</p>
              <ConfirmDeleteButton
                label={t('account.deleteButton')}
                onConfirm={handleDelete}
                title={t('account.confirmTitle')}
                description={t('account.confirmText', { email: user.email })}
                confirmLabel={t('account.confirmButton')}
              />
            </>
          )}
        </section>
        <Link to="/privacy" className="text-link">{t('privacy.link')}</Link>
      </div>
    </>
  )
}
