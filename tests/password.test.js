import assert from 'node:assert/strict'
import { test } from 'node:test'
import { passwordProblem } from '../src/utils/password.js'

test('rejects a password shorter than 8 characters', () => {
  assert.match(passwordProblem('1234567', '1234567'), /8/)
})

test('rejects two passwords that differ', () => {
  assert.notEqual(passwordProblem('12345678', '12345679'), null)
})

test('accepts 8 matching characters', () => {
  assert.equal(passwordProblem('12345678', '12345678'), null)
})
