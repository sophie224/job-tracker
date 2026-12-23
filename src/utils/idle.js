const MINUTE = 60 * 1000

export const IDLE_MS = 60 * MINUTE
const WARNING_MS = MINUTE

export function idleStatus(lastUsed, now) {
  const left = lastUsed + IDLE_MS - now
  if (left <= 0) return { expired: true, secondsLeft: null }
  return { expired: false, secondsLeft: left <= WARNING_MS ? Math.ceil(left / 1000) : null }
}

export function lastUsedAt({ saved, signedInAt, now }) {
  const savedTime = Number(saved)
  if (!savedTime) return now
  const signInTime = Date.parse(signedInAt) || 0
  return Math.min(Math.max(savedTime, signInTime), now)
}
