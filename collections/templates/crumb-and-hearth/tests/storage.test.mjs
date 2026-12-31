import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clearVisitorStorage, loadVisitor, saveVisitor } from '../src/lib/storage.ts'

test('readable visitor state survives a storage write failure', () => {
  clearVisitorStorage()
  const original = globalThis.localStorage
  const originalWindow = globalThis.window
  const storage = {
    getItem: () => JSON.stringify({ upvotes: { 'q:test': 1 } }),
    setItem: () => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError')
    },
    removeItem: () => {},
  }
  globalThis.window = { localStorage: storage }
  try {
    const loaded = loadVisitor()
    assert.equal(loaded.persistent, false)
    assert.equal(loaded.state.upvotes['q:test'], 1)
  } finally {
    globalThis.window = originalWindow
  }
})

test('corrupt storage is not overwritten and cannot report persistence', () => {
  clearVisitorStorage()
  const originalWindow = globalThis.window
  let writes = 0
  const storage = {
    getItem: () => '{not-json',
    setItem: () => {
      writes += 1
    },
    removeItem: () => {},
  }
  globalThis.window = { localStorage: storage }
  try {
    const loaded = loadVisitor()
    assert.equal(loaded.persistent, false)
    saveVisitor(loaded.state)
    assert.equal(writes, 0)
  } finally {
    globalThis.window = originalWindow
  }
})
