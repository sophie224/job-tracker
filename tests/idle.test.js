import assert from 'node:assert/strict'
import { test } from 'node:test'
import { IDLE_MS, idleStatus, lastUsedAt } from '../src/utils/idle.js'

const MINUTE = 60 * 1000
const now = Date.UTC(2026, 11, 23, 12)

test('nothing happens for the first 59 minutes', () => {
  assert.deepEqual(idleStatus(now - 58 * MINUTE, now), { expired: false, secondsLeft: null })
})

test('the last minute counts down in seconds', () => {
  assert.deepEqual(idleStatus(now - 59 * MINUTE, now), { expired: false, secondsLeft: 60 })
  assert.deepEqual(idleStatus(now - IDLE_MS + 500, now), { expired: false, secondsLeft: 1 })
})

test('the session ends after an hour', () => {
  assert.deepEqual(idleStatus(now - IDLE_MS, now), { expired: true, secondsLeft: null })
})

test('a session without a saved time starts counting now', () => {
  assert.equal(lastUsedAt({ saved: null, signedInAt: '2026-12-20T08:00:00Z', now }), now)
})

test('a new sign-in counts as use, even if the saved time is old', () => {
  const signedInAt = new Date(now - MINUTE).toISOString()
  const saved = String(now - 5 * IDLE_MS)
  assert.equal(lastUsedAt({ saved, signedInAt, now }), now - MINUTE)
  assert.equal(lastUsedAt({ saved, signedInAt: undefined, now }), now - 5 * IDLE_MS)
})

test('a time in the future is treated as now', () => {
  assert.equal(lastUsedAt({ saved: String(now + IDLE_MS), signedInAt: null, now }), now)
})
