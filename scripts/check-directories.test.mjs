import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'directory-check-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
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
  const run = () =>
    spawnSync(process.execPath, ['scripts/check-directories.mjs'], { cwd, encoding: 'utf8' })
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

test('independent checkouts remain covered when ignored by the parent', (t) => {
  const { cwd, write, run } = fixture(t)
  write('.gitignore', '/docs/\n/blockchain/\n/packages/\n')
  for (const name of ['docs', 'blockchain', 'packages']) {
    write(name + '/README.md')
    execFileSync('git', ['init', '-q', name], { cwd })
    write(name + '/src/example.txt')
  }
  const check = run()
  assert.equal(check.status, 1)
  for (const name of ['docs', 'blockchain', 'packages']) {
    assert.ok(check.stderr.includes(name + '/src/README.md'))
    write(name + '/src/README.md')
  }
  assert.equal(run().status, 0)
})
