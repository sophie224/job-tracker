import assert from 'node:assert/strict'
import { test } from 'node:test'
import { oauthErrorKey } from '../src/utils/oauthError.js'

test('a normal visit to the login page shows no Google error', () => {
  assert.equal(oauthErrorKey(''), null)
  assert.equal(oauthErrorKey('#access_token=abc&token_type=bearer'), null)
})

test('closing the Google page is told apart from a failure', () => {
  assert.equal(oauthErrorKey('#error=access_denied&error_description=The+user+denied'), 'auth.googleCancelled')
  assert.equal(oauthErrorKey('#error=server_error&error_code=unexpected_failure'), 'auth.googleFailed')
})
