import { useEffect } from 'react'
import { t } from '../i18n'

export function usePageTitle(name) {
  useEffect(() => {
    document.title = name ? t('title.page', { name }) : t('title.home')
  }, [name])
}
