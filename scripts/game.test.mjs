import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import pins from '../game.json' with { type: 'json' }

import revisions from '../repositories.json' with { type: 'json' }

test('local packages and runtime have fixed digests', () => {
  assert.equal(pins.assets, revisions.assets)
  assert.equal(pins.blockchain, revisions.blockchain)
  assert.match(pins.blockchain, /^[a-f0-9]{40}$/)
  assert.deepEqual(Object.keys(pins.files).sort(), [
    'myaiworld-assets-0.2.0.tgz',
    'myaiworld-vara-0.2.0.tgz',
  ])
  for (const hash of Object.values({ ...pins.files, ...pins.runtime }))
    assert.match(hash, /^[a-f0-9]{64}$/)
})

test('an unsupported command exits before loading the network', () => {
  const result = spawnSync(process.execPath, ['scripts/run.mjs', 'deploy'], { encoding: 'utf8' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Expected dev or start/)
})

test('local client build rejects a different workspace before installing', () => {
  const result = spawnSync(process.execPath, ['scripts/client.mjs', '.'], { encoding: 'utf8' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Unexpected package/)
})

test('disposable client never runs against a selected public network', () => {
  const result = spawnSync(process.execPath, ['scripts/preview-client.mjs'], {
    encoding: 'utf8',
    env: { ...process.env, VARA_NETWORK: 'main' },
  })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /only local DEV/)
})

test('direct preview and public compilation reject missing or conflicting selection', () => {
  for (const [args, network] of [
    [['--direct'], 'test'],
    [['--test'], 'test'],
    [['--test', 'file.json'], 'main'],
  ]) {
    const result = spawnSync(process.execPath, ['scripts/preview-client.mjs', ...args], {
      encoding: 'utf8',
      env: { ...process.env, VARA_NETWORK: network },
    })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /only local DEV|testnet manifest/)
  }
})

test('current DEV preview refuses options that create another world or sign demo actions', () => {
  for (const key of ['MAW_DIRECT_ALT', 'MAW_DIRECT_DEMO']) {
    const result = spawnSync(process.execPath, ['scripts/preview-client.mjs', '--direct'], {
      encoding: 'utf8',
      env: { ...process.env, VARA_NETWORK: 'dev', [key]: '1' },
    })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /Temporary worlds and demo signers are disabled/)
  }
})
