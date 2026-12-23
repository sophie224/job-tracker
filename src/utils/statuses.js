import { t } from '../i18n/index.js'

export const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected']

export const STAGES = ['wishlist', 'applied', 'interview', 'offer']

export function statusLabel(status) {
  return t(`status.${status}`)
}
