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
  return new Date(timestamp).toLocaleString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatTime(value) {
  return new Date(value).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function formatDayAndTime(value) {
  const weekday = new Date(value).toLocaleDateString(undefined, { weekday: 'short' })
  return `${weekday}, ${formatTime(value)}`
}

function startOfDay(value) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function relativeDay(value, today = new Date()) {
  const days = Math.round((startOfDay(value) - startOfDay(today)) / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days > 1) return `In ${days} days`
  return 'Past'
}

export function formatMonthDay(value) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
