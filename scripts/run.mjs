import { createHash } from 'node:crypto'
import pins from '../game.json' with { type: 'json' }
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'

const root = fileURLToPath(new URL('../../', import.meta.url))
const task = process.argv[2]
if (!['start', 'dev'].includes(task)) throw Error('Expected dev or start')
for (const name of ['web', 'world-node']) {
  const pkg = JSON.parse(readFileSync(resolve(root, name, 'package.json'), 'utf8'))
  if (pkg.name !== '@myaiworld/' + name) throw Error('Unexpected sibling ' + name)
}
if (!process.env.VARA_PACKAGE) throw Error('Set VARA_PACKAGE to the prepared Vara package')
for (const [name, hash] of Object.entries(pins.runtime)) {
  const bytes = readFileSync(resolve(process.env.VARA_PACKAGE, name))
  if (createHash('sha256').update(bytes).digest('hex') !== hash)
    throw Error('Vara runtime mismatch ' + name)
}
const runtime = resolve(process.env.VARA_PACKAGE, 'node/runtime.mjs')
const { runWithNetwork } = await import(pathToFileURL(runtime))
if (task === 'start') process.env.WEB_DIST = resolve(root, 'web/dist')
await runWithNetwork(task, process.argv.slice(3), {
  start: [process.execPath, resolve(root, 'world-node/dist/index.js')],
  dev: [process.execPath, fileURLToPath(new URL('dev.mjs', import.meta.url))],
})
