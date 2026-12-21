import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pins from '../game.json' with { type: 'json' }

for (const name of ['assets', 'world-node', 'web']) {
  const cwd = fileURLToPath(new URL('../../' + name + '/', import.meta.url))
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json')))
  if (pkg.name !== '@myaiworld/' + name) throw Error('Unexpected sibling ' + name)
  if (name !== 'assets') {
    for (const [file, hash] of Object.entries(pins.files)) {
      const actual = createHash('sha256')
        .update(readFileSync(join(cwd, file)))
        .digest('hex')
      if (actual !== hash) throw Error('Package mismatch in ' + name + '/' + file)
    }
  }
  execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'check'], {
    cwd,
    stdio: 'inherit',
  })
}
