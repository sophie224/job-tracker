import { idleStatus, lastUsedAt } from './idle.js'

const LAST_USED = 'job-tracker-last-used'
const REMEMBER = 'job-tracker-remember'
const IDLE_LOGOUT = 'job-tracker-idle-logout'

export function markUsed() {
  localStorage.setItem(LAST_USED, Date.now())
  localStorage.removeItem(IDLE_LOGOUT)
}

export function markSignIn(remember) {
  markUsed()
  if (remember) localStorage.setItem(REMEMBER, 'true')
  else localStorage.removeItem(REMEMBER)
}

export function markIdleLogout() {
  localStorage.setItem(IDLE_LOGOUT, 'true')
}

export function wasIdleLogout() {
  return localStorage.getItem(IDLE_LOGOUT) === 'true'
}

export function clearSessionMarks() {
  for (const key of [LAST_USED, REMEMBER, IDLE_LOGOUT]) localStorage.removeItem(key)
}

export function currentIdleStatus(signedInAt) {
  if (localStorage.getItem(REMEMBER) === 'true') return { expired: false, secondsLeft: null }
  const now = Date.now()
  return idleStatus(lastUsedAt({ saved: localStorage.getItem(LAST_USED), signedInAt, now }), now)
}
