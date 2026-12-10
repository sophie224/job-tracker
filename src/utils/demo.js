export const DEMO_EMAIL = 'demo@jobtracker.dev'
export const DEMO_PASSWORD = 'try-the-demo-2026'

export function isDemoUser(user) {
  return user?.email === DEMO_EMAIL
}
