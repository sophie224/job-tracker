import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import en from '../src/i18n/en.js'
import ka from '../src/i18n/ka.js'
import { setLanguage, t } from '../src/i18n/index.js'
import { formatDate, formatTime, relativeDay } from '../src/utils/dateTime.js'

function placeholders(entry) {
  const text = typeof entry === 'string' ? entry : entry.other
  return [...text.matchAll(/\{\w+\}/g)].map(([name]) => name).sort()
}

afterEach(() => setLanguage('en'))

test('both languages have the same texts and the same placeholders', () => {
  assert.deepEqual(Object.keys(ka).sort(), Object.keys(en).sort())
  for (const key of Object.keys(en)) {
    assert.deepEqual(placeholders(ka[key]), placeholders(en[key]), key)
  }
})

test('English has a singular form', () => {
  assert.equal(t('applications.count', { count: 1 }), '1 application')
  assert.equal(t('applications.count', { count: 2 }), '2 applications')
})

test('dates and times are written in Georgian', () => {
  setLanguage('ka')
  assert.equal(formatDate('2026-12-25'), '25 დეკ 2026')
  assert.equal(formatTime(new Date(2026, 11, 25, 9, 5)), '09:05')
  assert.equal(relativeDay(new Date(2026, 11, 24, 1), new Date(2026, 11, 23, 23)), 'ხვალ')
})
