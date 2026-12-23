import assert from 'node:assert/strict'
import { test } from 'node:test'
import { withAppliedDate } from '../src/utils/appliedDate.js'

const today = new Date(2026, 11, 23, 9)

test('moving a saved job to applied sets the date to today', () => {
  const changes = withAppliedDate({ applied_at: null }, { status: 'applied' }, today)
  assert.deepEqual(changes, { status: 'applied', applied_at: '2026-12-23' })
})

test('an existing applied date is kept', () => {
  const changes = withAppliedDate({ applied_at: '2026-12-01' }, { status: 'interview' }, today)
  assert.deepEqual(changes, { status: 'interview' })
})

test('a date chosen in the form wins, even when it is empty', () => {
  const requested = { status: 'applied', applied_at: null }
  assert.deepEqual(withAppliedDate({ applied_at: null }, requested, today), requested)
})

test('saving for later or rejecting does not count as applying', () => {
  assert.deepEqual(withAppliedDate({ applied_at: null }, { status: 'wishlist' }, today), { status: 'wishlist' })
  assert.deepEqual(withAppliedDate({ applied_at: null }, { status: 'rejected' }, today), { status: 'rejected' })
})

test('changes without a status are left alone', () => {
  assert.deepEqual(withAppliedDate({ applied_at: null }, { notes: 'Hi' }, today), { notes: 'Hi' })
})
