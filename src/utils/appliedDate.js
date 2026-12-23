import { toDateString } from './dateTime.js'

const SENT_STATUSES = ['applied', 'interview', 'offer']

export function withAppliedDate(application, changes, today = new Date()) {
  if (!SENT_STATUSES.includes(changes.status)) return changes
  if (application.applied_at || 'applied_at' in changes) return changes
  return { ...changes, applied_at: toDateString(today) }
}
