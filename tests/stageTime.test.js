import assert from 'node:assert/strict'
import { test } from 'node:test'
import { averageStageDays } from '../src/utils/stageTime.js'

const now = new Date('2026-12-23T12:00:00Z')

function change(application_id, to_status, day) {
  return { application_id, to_status, changed_at: `2026-12-${day}T12:00:00+00:00` }
}

test('finished and current stages are averaged across jobs', () => {
  const changes = [
    change(1, 'wishlist', '01'),
    change(2, 'applied', '13'),
    change(1, 'applied', '03'),
    change(1, 'interview', '07'),
  ]
  assert.deepEqual(averageStageDays(changes, now), [
    { status: 'wishlist', days: 2 },
    { status: 'applied', days: 7 },
    { status: 'interview', days: 16 },
  ])
})

test('offers and rejections are the end of the road, not a stage to wait in', () => {
  const changes = [change(1, 'applied', '01'), change(1, 'rejected', '05')]
  assert.deepEqual(averageStageDays(changes, now), [{ status: 'applied', days: 4 }])
})

test('no history gives no stages', () => {
  assert.deepEqual(averageStageDays([], now), [])
})
