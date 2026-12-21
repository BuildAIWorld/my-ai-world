// Check tracked and new project files, excluding generated/ignored local data.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
  cwd: root,
  encoding: 'utf8',
}).split('\0')
const dirs = new Set(['.'])
for (const path of files) {
  if (!path || !existsSync(join(root, path))) continue
  for (let dir = dirname(path); !dirs.has(dir); dir = dirname(dir)) dirs.add(dir)
}
for (const dir of dirs) {
  if (!existsSync(join(root, dir, 'README.md'))) {
    console.error('Missing directory guide:', join(dir, 'README.md'))
    process.exitCode = 1
  }
}
if (!process.exitCode) console.log('Directory guides checked:', dirs.size)
