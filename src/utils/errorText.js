import { hasText, t } from '../i18n/index.js'

export function errorText(error) {
  const key = `errors.${error.code}`
  return hasText(key) ? t(key) : error.message
}
