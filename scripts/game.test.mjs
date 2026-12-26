import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { checkConsumer, checkRegistrySDK, usesLegacyArchives } from './asset-sdk.mjs'
import test from 'node:test'
import pins from '../game.json' with { type: 'json' }

test('historical package and runtime inputs remain independent of current npm checkouts', () => {
  assert.equal(pins.assets, '9190f96f1e0153ae5e60676b67558c1915ef5e92')
  assert.equal(pins.blockchain, 'd38025c50d7b9bd95224a93b784d97a9f55ed4e1')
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
    [['--direct'], ''],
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
  const override = spawnSync(process.execPath, ['scripts/preview-client.mjs', '--direct'], {
    encoding: 'utf8',
    env: { ...process.env, VARA_NETWORK: 'dev', VARA_WORLD: 'retired' },
  })
  assert.equal(override.status, 1)
  assert.match(override.stderr, /only local DEV/)
  for (const key of ['MAW_DIRECT_ALT', 'MAW_DIRECT_DEMO']) {
    const result = spawnSync(process.execPath, ['scripts/preview-client.mjs', '--direct'], {
      encoding: 'utf8',
      env: { ...process.env, VARA_NETWORK: 'dev', [key]: '1' },
    })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /Temporary worlds and demo signers are disabled/)
  }
})

test('Web SDKs require an exact npm version, registry tarball and SHA-512', () => {
  for (const name of ['assets', 'vara']) {
    const id = '@myaiworld/' + name
    const pkg = { dependencies: { [id]: '1.0.0' } }
    const entry = {
      version: '1.0.0',
      resolved: 'https://registry.npmjs.org/' + id + '/-/' + name + '-1.0.0.tgz',
      integrity: 'sha512-' + createHash('sha512').update('reviewed').digest('base64'),
    }
    const check = (change) => checkRegistrySDK(pkg, {
      packages: { ['node_modules/' + id]: { ...entry, ...change } },
    }, name)
    check({})
    for (const change of [
      { version: '1.0.1' }, { resolved: 'file:local.tgz' }, { integrity: 'sha512-bad' },
      { resolved: entry.resolved.replace('registry.npmjs.org', 'example.org') },
    ]) assert.throws(() => check(change), /pinned registry SDK/)
    pkg.dependencies[id] = '^1.0.0'
    assert.throws(() => check({}), /pinned registry SDK/)
  }
})

test('current Web and World Node use npm, only historical pairs use game archives', () => {
  const dependencies = {}
  const packages = {}
  for (const name of ['assets', 'vara', 'game-core', 'protocol']) {
    const id = '@myaiworld/' + name
    dependencies[id] = '1.0.1'
    packages['node_modules/' + id] = {
      version: dependencies[id],
      resolved: 'https://registry.npmjs.org/' + id + '/-/' + name + '-1.0.1.tgz',
      integrity: 'sha512-' + createHash('sha512').update(id).digest('base64'),
    }
  }
  const legacy = () => usesLegacyArchives({ dependencies }, pins.files)
  assert.equal(legacy(), false)
  const reference = checkConsumer({ dependencies }, { packages })
  const other = structuredClone(packages)
  checkConsumer({ dependencies }, { packages: other }, reference)
  other['node_modules/@myaiworld/vara'].integrity =
    'sha512-' + createHash('sha512').update('other').digest('base64')
  assert.throws(() => checkConsumer({ dependencies }, { packages: other }, reference), /Mismatched/)
  other['node_modules/@myaiworld/vara'] = { ...reference.vara }
  const core = other['node_modules/@myaiworld/game-core']
  core.version = '1.0.2'
  core.resolved = core.resolved.replace('1.0.1', core.version)
  const different = { ...dependencies, '@myaiworld/game-core': core.version }
  assert.throws(() => checkConsumer({ dependencies: different }, { packages: other }, reference), /Mismatched/)
  delete packages['node_modules/@myaiworld/protocol']
  assert.throws(() => checkConsumer({ dependencies }, { packages }), /protocol/)
  dependencies['@myaiworld/assets'] = 'file:myaiworld-assets-0.2.0.tgz'
  assert.throws(legacy, /Unexpected local/)
  dependencies['@myaiworld/vara'] = 'file:myaiworld-vara-0.2.0.tgz'
  assert.equal(legacy(), true)
  dependencies['@myaiworld/assets'] = 'file:unreviewed.tgz'
  assert.throws(legacy, /Unexpected local/)
})
