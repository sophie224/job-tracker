import { t } from '../i18n/index.js'

const MIN_PASSWORD_LENGTH = 6

export function passwordProblem(password, confirmPassword) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return t('auth.passwordShort', { min: MIN_PASSWORD_LENGTH })
  }
  if (password !== confirmPassword) {
    return t('auth.passwordMismatch')
  }
  return null
}
