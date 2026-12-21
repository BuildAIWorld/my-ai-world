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
