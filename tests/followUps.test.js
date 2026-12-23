import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findFollowUps } from '../src/utils/followUps.js'

const today = new Date(2026, 11, 23, 9)

function job(id, values) {
  return { id, status: 'applied', applied_at: null, followed_up_at: null, ...values }
}

function ids(followUps) {
  return followUps.map(({ application }) => application.id)
}

test('a job shows up from the tenth day without a reply, oldest first', () => {
  const jobs = [
    job(1, { applied_at: '2026-12-14' }),
    job(2, { applied_at: '2026-12-13' }),
    job(3, { applied_at: '2026-12-01' }),
  ]
  assert.deepEqual(ids(findFollowUps(jobs, [], today)), [3, 2])
})

test('only applied jobs with a date and no planned interview need a follow-up', () => {
  const jobs = [
    job(1, { applied_at: '2026-12-01', status: 'rejected' }),
    job(2, {}),
    job(3, { applied_at: '2026-12-01' }),
  ]
  assert.deepEqual(findFollowUps(jobs, [{ application: { id: 3 } }], today), [])
})

test('following up hides the job for another ten days', () => {
  const recent = job(1, { applied_at: '2026-11-20', followed_up_at: '2026-12-20' })
  const older = job(2, { applied_at: '2026-11-20', followed_up_at: '2026-12-10' })
  const result = findFollowUps([recent, older], [], today)
  assert.deepEqual(ids(result), [2])
  assert.equal(result[0].again, true)
  assert.equal(result[0].days, 13)
})
