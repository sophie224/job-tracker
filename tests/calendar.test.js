import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { setLanguage } from '../src/i18n/index.js'
import { calendarFile, googleCalendarUrl } from '../src/utils/calendar.js'

const interview = {
  id: 7,
  type: 'technical',
  scheduled_at: '2026-12-25T13:30:00+00:00',
  notes: 'Live coding; bring notes, 90 minutes\nZoom',
}
const application = { company: 'Pixel Studio', position: 'Frontend Developer' }
const link = 'https://example.com/applications/1'

afterEach(() => setLanguage('en'))

test('the Google link carries the title and a one-hour slot in UTC', () => {
  const { searchParams } = new URL(googleCalendarUrl(interview, application, link))
  assert.equal(searchParams.get('text'), 'Technical interview: Pixel Studio')
  assert.equal(searchParams.get('dates'), '20261225T133000Z/20261225T143000Z')
  assert.match(searchParams.get('details'), /Frontend Developer\n/)
})

test('the calendar file escapes special characters', () => {
  const file = calendarFile(interview, application, link, new Date('2026-12-23T10:00:00Z'))
  const unfolded = file.replace(/\r\n /g, '')
  assert.ok(unfolded.includes('DTSTART:20261225T133000Z\r\nDTEND:20261225T143000Z'))
  assert.ok(unfolded.includes('Live coding\\; bring notes\\, 90 minutes\\nZoom'))
  assert.ok(file.endsWith('END:VCALENDAR\r\n'))
})

test('no line is longer than 75 bytes, also in Georgian', () => {
  setLanguage('ka')
  const notes = 'მოამზადე კითხვები გუნდზე და პროექტებზე, რომლებზეც ახლა მუშაობენ'
  const file = calendarFile({ ...interview, notes }, application, link)
  for (const line of file.split('\r\n')) {
    assert.ok(Buffer.byteLength(line) <= 75, line)
  }
  assert.ok(file.replace(/\r\n /g, '').includes('მუშაობენ'))
})
