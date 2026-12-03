import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createContext, NotVerifiedError } from '../context.ts'
import { emptySnapshot, fixtureNow, unavailable } from '../fixtures.ts'
import { support } from './contrib-support.ts'

const run = (snapshot = emptySnapshot()) => support.evaluate(createContext(snapshot, fixtureNow))

test('passes with a local SUPPORT.md', () => {
  const outcome = run(emptySnapshot({ files: { 'SUPPORT.md': 'Ask questions in GitHub Discussions.' } }))
  assert.equal(outcome.status, 'pass')
})

test('passes with an inherited SUPPORT file', () => {
  const outcome = run(emptySnapshot({ ownerDefaults: ['SUPPORT.md'] }))
  assert.equal(outcome.status, 'pass')
})

test('passes on a remote workspace with content not checked', () => {
  const outcome = run(emptySnapshot({ repoTree: ['.github/SUPPORT.md'] }))
  assert.equal(outcome.status, 'pass')
  assert.match(outcome.evidence.join(' '), /content not checked/)
})

test('warns when SUPPORT.md contains template placeholders', () => {
  const outcome = run(emptySnapshot({ files: { 'SUPPORT.md': 'Contact [INSERT EMAIL]' } }))
  assert.equal(outcome.status, 'warn')
})

test('fails when no SUPPORT file is present', () => {
  assert.equal(run().status, 'fail')
})

test('is not verified when owner defaults could not be read', () => {
  assert.throws(
    () => run({ ...emptySnapshot(), ownerDefaults: unavailable('rate_limited') }),
    NotVerifiedError,
  )
})
