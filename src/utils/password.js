const MIN_PASSWORD_LENGTH = 8

export function passwordProblem(password, confirmPassword) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.'
  }
  return null
}
