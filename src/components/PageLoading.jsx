import { t } from '../i18n'

export default function PageLoading({ children }) {
  return (
    <div className="flex min-h-[70vh] flex-1 items-center justify-center bg-band text-band-muted">
      <p className="animate-appear" role="status">{children ?? t('common.loading')}</p>
    </div>
  )
}
