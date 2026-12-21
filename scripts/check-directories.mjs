// Check tracked and new project files, excluding generated/ignored local data.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { posix as path } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
function projectFiles(dir) {
  return execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
    cwd: path.join(root, dir),
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean)
    .map((file) => path.join(dir, file))
}
const files = projectFiles('.')
for (const repo of ['docs', 'blockchain', 'packages']) {
  if (existsSync(path.join(root, repo, '.git'))) files.push(...projectFiles(repo))
}
const dirs = new Set(['.'])
const guides = new Set()
for (const file of files) {
  if (!file || !existsSync(path.join(root, file))) continue
  if (path.basename(file) === 'README.md') guides.add(path.dirname(file))
  for (let dir = path.dirname(file); !dirs.has(dir); dir = path.dirname(dir)) dirs.add(dir)
}

// A module guide can explicitly cover small children. Never inherit across
// another module's README, or use a catch-all declaration for an entire tree.
const coverage = new Map()
function coveredByParent(dir) {
  if (path.dirname(dir) === '.' || dir.startsWith('docs/')) return false
  let parent = path.dirname(dir)
  while (parent !== '.' && !guides.has(parent)) parent = path.dirname(parent)
  if (parent === '.') return false
  if (!coverage.has(parent)) {
    const guide = readFileSync(path.join(root, parent, 'README.md'), 'utf8')
    const entries = guide.matchAll(/^[-*][ \t]+`([^`\r\n]+)\/`[ \t]+\S/gm)
    coverage.set(parent, new Set(Array.from(entries, (entry) => entry[1])))
  }
  return coverage.get(parent).has(path.relative(parent, dir))
}

let inherited = 0
for (const dir of dirs) {
  if (guides.has(dir)) continue
  if (coveredByParent(dir)) {
    inherited++
    continue
  }
  console.error('Missing directory guide:', path.join(dir, 'README.md'))
  process.exitCode = 1
}
if (!process.exitCode) console.log('Directory guides checked:', dirs.size, 'inherited:', inherited)
