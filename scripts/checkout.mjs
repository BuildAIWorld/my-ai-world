// Only an explicit checkout can create a missing sibling. Existing trees are read-only.
import { execFileSync } from 'node:child_process'
import { existsSync, lstatSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import revisions from '../repositories.json' with { type: 'json' }

const root = fileURLToPath(new URL('../../', import.meta.url))
const args = process.argv.slice(2)
const https = args[0] === '--https'
const clone = https || args[0] === '--clone'
const selected = clone ? args.slice(1) : args
const names = selected.length ? selected : Object.keys(revisions)
const git = (...args) =>
  execFileSync('git', args, {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, GIT_OPTIONAL_LOCKS: '0' },
  }).trim()

for (const name of names) {
  if (
    !/^[a-z][a-z0-9-]*$/.test(name) ||
    !Object.hasOwn(revisions, name) ||
    !/^[0-9a-f]{40}$/.test(revisions[name])
  )
    throw Error('Invalid repository or pin: ' + name)
}

for (const name of names) {
  const path = join(root, name)
  const expected = revisions[name]
  try {
    const entry = lstatSync(path, { throwIfNoEntry: false })
    if (!entry && clone) {
      git(
        'clone',
        '--single-branch',
        '--branch',
        'main',
        (https ? 'https://github.com/BuildAIWorld/' : 'git@github.com:BuildAIWorld/') +
          name +
          '.git',
        name,
      )
      if (git('-C', name, 'rev-parse', 'HEAD') !== expected) {
        git('-C', name, 'switch', '--detach', expected)
      }
    } else if (!entry?.isDirectory() || !existsSync(join(path, '.git'))) {
      throw Error(entry ? 'expected a sibling checkout' : 'missing checkout')
    }
    const head = git('-C', name, 'rev-parse', 'HEAD')
    const changes = git('-C', name, 'status', '--porcelain')
    const branch = git('-C', name, 'rev-parse', '--abbrev-ref', 'HEAD')
    console.log(path, branch, head, changes ? 'modified' : 'clean')
    if (head !== expected || changes) throw Error('expected clean ' + expected)
  } catch (error) {
    console.error(name, error.message)
    process.exitCode = 1
  }
}
