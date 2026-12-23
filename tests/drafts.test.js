import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { clearDraft, clearDrafts, keepDraftsOf, readDraft, saveDraft } from '../src/utils/drafts.js'

function memoryStorage() {
  const items = new Map()
  return {
    get length() {
      return items.size
    },
    key: (index) => [...items.keys()][index] ?? null,
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: (key) => items.delete(key),
  }
}

beforeEach(() => {
  globalThis.sessionStorage = memoryStorage()
})

test('a draft can be read back until it is cleared', () => {
  saveDraft('ana', 'application-new', { company: 'Lumen' })
  assert.deepEqual(readDraft('ana', 'application-new'), { company: 'Lumen' })
  assert.equal(readDraft('ana', 'application-7'), null)

  clearDraft('ana', 'application-new')
  assert.equal(readDraft('ana', 'application-new'), null)
})

test('a broken draft is ignored', () => {
  saveDraft('ana', 'application-new', { company: 'Lumen' })
  sessionStorage.setItem(sessionStorage.key(0), '{oops')
  assert.equal(readDraft('ana', 'application-new'), null)
})

test('when another person signs in, only their drafts stay', () => {
  saveDraft('ana', 'application-new', { company: 'Lumen' })
  saveDraft('ana', 'application-7', { company: 'Orbit' })
  saveDraft('nino', 'application-new', { company: 'Pine' })
  keepDraftsOf('nino')
  assert.equal(readDraft('ana', 'application-new'), null)
  assert.equal(readDraft('ana', 'application-7'), null)
  assert.deepEqual(readDraft('nino', 'application-new'), { company: 'Pine' })
})

test('clearing all drafts leaves other saved things alone', () => {
  saveDraft('ana', 'application-new', { company: 'Lumen' })
  sessionStorage.setItem('other', 'stays')
  clearDrafts()
  assert.equal(readDraft('ana', 'application-new'), null)
  assert.equal(sessionStorage.getItem('other'), 'stays')
})
