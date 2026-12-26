import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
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

test('retired disposable preview cannot start a network', () => {
  const result = spawnSync(process.execPath, ['scripts/preview-client.mjs'], {
    encoding: 'utf8',
    env: { ...process.env, VARA_NETWORK: 'main' },
  })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /only local DEV/)
})

test('preview refuses testnet, retired compilation and unexpected options', () => {
  for (const [args, network] of [
    [['--direct'], 'test'],
    [['--test', 'file.json'], 'test'],
    [['--direct', 'other'], 'dev'],
    [['--test'], 'test'],
    [['--test', 'file.json'], 'main'],
  ]) {
    const result = spawnSync(process.execPath, ['scripts/preview-client.mjs', ...args], {
      encoding: 'utf8',
      env: { ...process.env, VARA_NETWORK: network },
    })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /only local DEV/)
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

test('local SDK checks every application lock and never replaces unexpected bytes', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'asset-lock-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const script = join(root, 'hub/scripts/asset-sdk.mjs')
  mkdirSync(join(root, 'hub/scripts'), { recursive: true })
  copyFileSync(new URL('asset-sdk.mjs', import.meta.url), script)
  const run = (name) => spawnSync(process.execPath, [script, name], { encoding: 'utf8' })
  assert.match(run('other').stderr, /Unknown SDK consumer/)
  const file = 'myaiworld-assets-1.0.0.tgz'
  const spec = 'file:' + file
  const integrity = 'sha512-' + createHash('sha512').update('reviewed').digest('base64')
  for (const name of ['web', 'council', 'website']) {
    const dir = join(root, name)
    mkdirSync(dir)
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { '@myaiworld/assets': spec } }))
    const lock = (resolved) => writeFileSync(join(dir, 'package-lock.json'), JSON.stringify({
      packages: { 'node_modules/@myaiworld/assets': { version: '1.0.0', resolved, integrity } },
    }))
    writeFileSync(join(dir, file), 'reviewed')
    lock('file:other.tgz')
    assert.match(run(name).stderr, /Expected the locked local Assets SDK/)
    lock(spec)
    assert.equal(run(name).status, 0)
    writeFileSync(join(dir, file), 'changed')
    assert.match(run(name).stderr, /Assets SDK mismatch/)
  }
})
