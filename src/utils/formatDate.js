import { getLocale } from '../i18n/index.js'
import { toDate } from './dateTime.js'

export function formatDate(value) {
  return toDate(value).toLocaleDateString(getLocale(), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
