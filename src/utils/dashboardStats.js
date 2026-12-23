import { getLocale } from '../i18n/index.js'
import { STATUSES, statusLabel } from './statuses.js'

const RESPONDED = ['interview', 'offer', 'rejected']

export function computeStats(applications) {
  const count = (status) => applications.filter((app) => app.status === status).length

  const applied = applications.filter((app) => app.status !== 'wishlist').length
  const responded = applications.filter((app) => RESPONDED.includes(app.status)).length

  return {
    total: applications.length,
    applied,
    interviewing: count('interview'),
    offers: count('offer'),
    responseRate: applied === 0 ? null : Math.round((responded / applied) * 100),
  }
}

export function countByStatus(applications) {
  return STATUSES.map((status) => ({
    status,
    label: statusLabel(status),
    count: applications.filter((app) => app.status === status).length,
  }))
}

function pad(number) {
  return String(number).padStart(2, '0')
}

function toKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function startOfWeek(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const daysSinceMonday = (monday.getDay() + 6) % 7
  monday.setDate(monday.getDate() - daysSinceMonday)
  return monday
}

export function countByWeek(applications, weeks = 8, today = new Date()) {
  const thisWeek = startOfWeek(today)
  const buckets = []

  for (let i = weeks - 1; i >= 0; i--) {
    const start = new Date(thisWeek)
    start.setDate(thisWeek.getDate() - i * 7)
    buckets.push({
      key: toKey(start),
      label: start.toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' }),
      count: 0,
    })
  }

  for (const app of applications) {
    if (!app.applied_at) continue
    const [year, month, day] = app.applied_at.split('-').map(Number)
    const key = toKey(startOfWeek(new Date(year, month - 1, day)))
    const bucket = buckets.find((b) => b.key === key)
    if (bucket) bucket.count++
  }

  return buckets
}
