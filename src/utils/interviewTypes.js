import { t } from '../i18n/index.js'

export const INTERVIEW_TYPES = ['phone_screen', 'technical', 'behavioral', 'onsite', 'final', 'other']

export function interviewTypeLabel(type) {
  return t(`interviewType.${type}`)
}
