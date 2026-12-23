import { useAuth } from '../hooks/useAuth'
import { isDemoUser } from '../utils/demo'
import { t } from '../i18n'

export default function DemoBanner() {
  const { user } = useAuth()

  if (!isDemoUser(user)) return null

  return (
    <div className="bg-paper text-band">
      <p className="shell py-2.5 text-sm">
        <strong className="font-bold">{t('demo.bannerTitle')}</strong> {t('demo.bannerText')}
      </p>
    </div>
  )
}
