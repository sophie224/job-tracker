import { getLocale, t } from '../i18n/index.js'

function pad(number) {
  return String(number).padStart(2, '0')
}

export function toDateTimeLocal(timestamp) {
  if (!timestamp) return ''
  const d = new Date(timestamp)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function fromDateTimeLocal(value) {
  return new Date(value).toISOString()
}

export function formatDateTime(timestamp) {
  return new Date(timestamp).toLocaleString(getLocale(), {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatTime(value) {
  return new Date(value).toLocaleTimeString(getLocale(), { hour: 'numeric', minute: '2-digit' })
}

export function formatDayAndTime(value) {
  const weekday = new Date(value).toLocaleDateString(getLocale(), { weekday: 'short' })
  return `${weekday}, ${formatTime(value)}`
}

function startOfDay(value) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function relativeDay(value, today = new Date()) {
  const days = Math.round((startOfDay(value) - startOfDay(today)) / 86400000)
  if (days === 0) return t('day.today')
  if (days === 1) return t('day.tomorrow')
  if (days > 1) return t('day.inDays', { count: days })
  return t('day.past')
}

export function formatMonthDay(value) {
  return new Date(value).toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' })
}
