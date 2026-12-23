import { getLanguage, getLocale, t } from '../i18n/index.js'

const GEORGIAN_MONTHS = [
  'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
  'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი',
]
const GEORGIAN_WEEKDAYS = ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი']

function pad(number) {
  return String(number).padStart(2, '0')
}

function isGeorgian() {
  return getLanguage() === 'ka'
}

export function toDate(value) {
  return typeof value === 'string' && value.length === 10 ? new Date(`${value}T00:00:00`) : new Date(value)
}

export function toDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function toDateTimeLocal(timestamp) {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return `${toDateString(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function fromDateTimeLocal(value) {
  return new Date(value).toISOString()
}

export function monthName(value, length = 'long') {
  const date = toDate(value)
  if (!isGeorgian()) return date.toLocaleDateString(getLocale(), { month: length })
  const name = GEORGIAN_MONTHS[date.getMonth()]
  return length === 'short' ? name.slice(0, 3) : name
}

export function weekdayName(value, length = 'long') {
  const date = toDate(value)
  if (!isGeorgian()) return date.toLocaleDateString(getLocale(), { weekday: length })
  const name = GEORGIAN_WEEKDAYS[date.getDay()]
  return length === 'short' ? name.slice(0, 3) : name
}

export function formatMonthDay(value) {
  const date = toDate(value)
  if (isGeorgian()) return `${date.getDate()} ${monthName(date, 'short')}`
  return date.toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' })
}

export function formatDate(value) {
  const date = toDate(value)
  if (isGeorgian()) return `${formatMonthDay(date)} ${date.getFullYear()}`
  return date.toLocaleDateString(getLocale(), { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatTime(value) {
  const date = new Date(value)
  if (isGeorgian()) return `${pad(date.getHours())}:${pad(date.getMinutes())}`
  return date.toLocaleTimeString(getLocale(), { hour: 'numeric', minute: '2-digit' })
}

export function formatDayAndTime(value) {
  return `${weekdayName(value, 'short')}, ${formatTime(value)}`
}

export function formatDateTime(value) {
  return `${weekdayName(value, 'short')}, ${formatDate(value)}, ${formatTime(value)}`
}

function startOfDay(value) {
  const date = toDate(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function daysBetween(from, to) {
  return Math.round((startOfDay(to) - startOfDay(from)) / 86400000)
}

export function relativeDay(value, today = new Date()) {
  const days = daysBetween(today, value)
  if (days === 0) return t('day.today')
  if (days === 1) return t('day.tomorrow')
  if (days > 1) return t('day.inDays', { count: days })
  return t('day.past')
}
