import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computeStats, countByWeek } from '../src/utils/dashboardStats.js'

test('response rate counts every answer and leaves out saved jobs', () => {
  const jobs = ['wishlist', 'applied', 'applied', 'interview', 'rejected'].map((status) => ({ status }))
  const stats = computeStats(jobs)
  assert.equal(stats.total, 5)
  assert.equal(stats.applied, 4)
  assert.equal(stats.responseRate, 50)
})

test('there is no response rate before the first application', () => {
  assert.equal(computeStats([{ status: 'wishlist' }]).responseRate, null)
})

test('weeks start on Monday and jobs moved back to the wishlist are not counted', () => {
  const jobs = [
    { status: 'applied', applied_at: '2026-12-21' },
    { status: 'applied', applied_at: '2026-12-20' },
    { status: 'wishlist', applied_at: '2026-12-22' },
    { status: 'applied', applied_at: null },
  ]
  const weeks = countByWeek(jobs, 2, new Date(2026, 11, 23))
  assert.deepEqual(weeks.map(({ key, count }) => [key, count]), [['2026-12-14', 1], ['2026-12-21', 1]])
})
