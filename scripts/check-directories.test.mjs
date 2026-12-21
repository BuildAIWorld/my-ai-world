import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'

function fixture(t) {
  const parent = mkdtempSync(join(tmpdir(), 'directory-check-'))
  const cwd = join(parent, 'my-ai-world')
  mkdirSync(cwd)
  t.after(() => rmSync(parent, { recursive: true, force: true }))
  execFileSync('git', ['init', '-q'], { cwd })
  function write(file, content = 'guide') {
    mkdirSync(dirname(join(cwd, file)), { recursive: true })
    writeFileSync(join(cwd, file), content)
  }
  write('README.md')
  write('scripts/README.md')
  copyFileSync(
    new URL('./check-directories.mjs', import.meta.url),
    join(cwd, 'scripts/check-directories.mjs'),
  )
  const run = (...args) =>
    spawnSync(process.execPath, ['scripts/check-directories.mjs', ...args], {
      cwd,
      encoding: 'utf8',
    })
  return { cwd, write, run }
}

test('a module can describe small subdirectories individually', (t) => {
  const { write, run } = fixture(t)
  write('app/README.md', '- `lib/` helpers\n- `lib/test/` checks')
  write('app/lib/test/example.js')
  write('.gitignore', 'ignored/\n')
  write('ignored/tmp/data')
  assert.equal(run().status, 0)
  write('app/lib/README.md', '- `test/`  ')
  assert.match(run().stderr, /app\/lib\/test\/README.md/)
  write('app/lib/README.md', '- `test/` checks')
  assert.equal(run().status, 0)
  write('app/library/file.js')
  assert.match(run().stderr, /app\/library\/README.md/)
})

test('repository automation needs no guide but project folders still do', (t) => {
  const { write, run } = fixture(t)
  write('.github/workflows/ci.yml')
  assert.equal(run().status, 0)
  write('app/README.md')
  write('app/.github/config.yml')
  assert.match(run().stderr, /app\/\.github\/README.md/)
})

test('a workflow guide is fine but a GitHub homepage override fails', (t) => {
  const { write, run } = fixture(t)
  write('.github/AUTOMATION.md')
  write('.github/workflows/README.md')
  assert.equal(run().status, 0)
  write('.github/README.md')
  assert.match(run().stderr, /shadows the project overview/)
})

test('root, top-level and docs guides cannot be inherited', (t) => {
  const { write, run } = fixture(t)
  write('README.md', '- `app/` application')
  write('app/code.js')
  write('docs/README.md', '- `notes/` drafts')
  write('docs/notes/idea.md')
  const check = run()
  assert.equal(check.status, 1)
  assert.match(check.stderr, /app\/README.md/)
  assert.match(check.stderr, /docs\/notes\/README.md/)
})

test('sibling checks use the manifest and the common parent', (t) => {
  const { cwd, write, run } = fixture(t)
  write('repositories.json', JSON.stringify({ experiments: 'a'.repeat(40) }))
  write('../experiments/README.md')
  execFileSync('git', ['init', '-q', '../experiments'], { cwd })
  write('../experiments/.github/workflows/ci.yml')
  write('../experiments/src/example.txt')
  assert.equal(run().status, 0)
  assert.match(run('--siblings').stderr, /experiments\/src\/README.md/)
  write('../experiments/src/README.md')
  assert.equal(run('--siblings').status, 0)
})
