// Populate a fresh workspace without changing an existing developer checkout.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import revisions from '../repositories.json' with { type: 'json' }

const cwd = fileURLToPath(new URL('../', import.meta.url))
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
for (const name of ['docs', 'blockchain', 'packages']) {
  const revision = revisions[name]
  if (!/^[a-f0-9]{40}$/.test(revision)) throw Error('Invalid revision for ' + name)
  const target = new URL('../' + name + '/', import.meta.url)
  if (!existsSync(target)) {
    git(
      'clone',
      '--single-branch',
      '--branch',
      'main',
      'git@github.com:BuildAIWorld/' + name + '.git',
      name,
    )
    if (git('-C', name, 'rev-parse', 'HEAD') !== revision)
      git('-C', name, 'switch', '--detach', revision)
  }
  if (!existsSync(new URL('.git', target))) throw Error(name + ' is not a checkout')
  const head = git('-C', name, 'rev-parse', 'HEAD')
  const changes = git('-C', name, 'status', '--porcelain')
  console.log(name, head, changes ? 'modified' : 'clean')
  if (head !== revision || changes) {
    console.error('Expected clean', revision, 'for', name, '· existing files left untouched')
    process.exitCode = 1
  }
}
