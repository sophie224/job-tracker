import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filterApplications } from '../src/utils/filterApplications.js'

const JOBS = [
  { company: 'Pixel', position: 'Frontend Developer', status: 'applied', created_at: '2026-12-01', applied_at: '2026-12-02' },
  { company: 'atlas', position: 'Designer', status: 'wishlist', created_at: '2026-12-03', applied_at: null },
  { company: 'Kiwi', position: 'Web Developer', status: 'applied', created_at: '2026-12-02', applied_at: '2026-12-05' },
]

function companies(filters) {
  return filterApplications(JOBS, { search: '', status: 'all', sort: 'newest', ...filters }).map((job) => job.company)
}

test('searches company and position, ignoring case and spaces around', () => {
  assert.deepEqual(companies({ search: ' DEVELOPER ' }), ['Kiwi', 'Pixel'])
  assert.deepEqual(companies({ search: 'atl' }), ['atlas'])
})

test('filters by status together with search', () => {
  assert.deepEqual(companies({ status: 'applied', search: 'pixel' }), ['Pixel'])
  assert.deepEqual(companies({ status: 'offer' }), [])
})

test('sorts by date added, applied date and company', () => {
  assert.deepEqual(companies({ sort: 'newest' }), ['atlas', 'Kiwi', 'Pixel'])
  assert.deepEqual(companies({ sort: 'oldest' }), ['Pixel', 'Kiwi', 'atlas'])
  assert.deepEqual(companies({ sort: 'applied' }), ['Kiwi', 'Pixel', 'atlas'])
  assert.deepEqual(companies({ sort: 'company' }), ['atlas', 'Kiwi', 'Pixel'])
})
