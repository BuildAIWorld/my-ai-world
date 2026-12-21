import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import pins from '../repositories.json' with { type: 'json' }

test('manifest has one full commit per independent sibling', () => {
  assert.deepEqual(Object.keys(pins).sort(), [
    'assets',
    'blockchain',
    'council',
    'docs',
    'experiments',
    'packages',
    'web',
    'world-node',
  ])
  for (const sha of Object.values(pins)) assert.match(sha, /^[0-9a-f]{40}$/)
})

test('missing, dirty, mismatched and invalid siblings are never overwritten', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'my-ai-world-check-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const dir = join(cwd, 'my-ai-world')
  mkdirSync(join(dir, 'scripts'), { recursive: true })
  cpSync(new URL('./checkout.mjs', import.meta.url), join(dir, 'scripts/checkout.mjs'))
  const run = (...args) =>
    spawnSync(process.execPath, ['my-ai-world/scripts/checkout.mjs', ...args], {
      cwd,
      encoding: 'utf8',
      env: { ...process.env, GIT_ALLOW_PROTOCOL: 'file' },
    })
  const pin = (sha) => writeFileSync(join(dir, 'repositories.json'), JSON.stringify({ demo: sha }))
  pin('0'.repeat(40))
  assert.match(run().stderr, /missing checkout/)
  assert.match(run('--clone', '../demo').stderr, /Invalid repository/)
  const file = join(cwd, 'demo', 'README.md')
  mkdirSync(join(cwd, 'demo'))
  writeFileSync(file, 'original')
  assert.match(run('--clone').stderr, /expected a sibling checkout/)
  const git = (...args) =>
    execFileSync('git', ['-C', 'demo', ...args], { cwd, encoding: 'utf8' }).trim()
  git('init', '-q')
  git('add', 'README.md')
  git(
    '-c',
    'user.name=Fixture',
    '-c',
    'user.email=fixture@example.org',
    '-c',
    'commit.gpgsign=false',
    'commit',
    '-qm',
    'fixture',
  )
  const sha = git('rev-parse', 'HEAD')
  assert.match(run('--clone').stderr, /expected clean/)
  pin(sha)
  assert.equal(run('demo').status, 0)
  writeFileSync(file, 'working')
  assert.match(run('--clone').stdout, /modified/)
  assert.equal(readFileSync(file, 'utf8'), 'working')
  assert.equal(git('rev-parse', 'HEAD'), sha)
})
