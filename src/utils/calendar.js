import { t } from '../i18n/index.js'
import { interviewTypeLabel } from './interviewTypes.js'

const INTERVIEW_MINUTES = 60
const MAX_LINE_BYTES = 74

function toUtcStamp(value) {
  return new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, '')
}

function toEvent(interview, application, link) {
  const start = new Date(interview.scheduled_at)
  const end = new Date(start.getTime() + INTERVIEW_MINUTES * 60000)
  return {
    title: t('calendar.event', {
      type: interviewTypeLabel(interview.type),
      company: application.company,
    }),
    details: [application.position, interview.notes, link].filter(Boolean).join('\n'),
    start: toUtcStamp(start),
    end: toUtcStamp(end),
  }
}

function escapeText(text) {
  return text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')
}

function foldLine(line) {
  const encoder = new TextEncoder()
  const lines = ['']
  let size = 0
  for (const character of line) {
    const bytes = encoder.encode(character).length
    if (size + bytes > MAX_LINE_BYTES) {
      lines.push(' ')
      size = 1
    }
    lines[lines.length - 1] += character
    size += bytes
  }
  return lines.join('\r\n')
}

export function googleCalendarUrl(interview, application, link) {
  const event = toEvent(interview, application, link)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    details: event.details,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

export function calendarFile(interview, application, link, now = new Date()) {
  const event = toEvent(interview, application, link)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Job Tracker//Interviews//EN',
    'BEGIN:VEVENT',
    `UID:interview-${interview.id}@job-tracker`,
    `DTSTAMP:${toUtcStamp(now)}`,
    `DTSTART:${event.start}`,
    `DTEND:${event.end}`,
    `SUMMARY:${escapeText(event.title)}`,
    `DESCRIPTION:${escapeText(event.details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `${lines.map(foldLine).join('\r\n')}\r\n`
}
