import { checkConsumer, usesLegacyArchives } from './asset-sdk.mjs'
import { execFileSync } from 'node:child_process'
import { copyFileSync, constants, existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import pins from '../game.json' with { type: 'json' }

if (!process.argv[2]) throw Error('Supply an unused build directory outside the repositories')
const out = resolve(process.argv[2])
const root = fileURLToPath(new URL('../../', import.meta.url))
const run = (args, cwd) => execFileSync(process.execPath, args, { cwd, stdio: 'inherit' })
run(['scripts/checkout.mjs', 'assets', 'blockchain', 'world-node', 'web'])
let prepared = false
for (const name of ['assets', 'world-node', 'web']) {
  const cwd = join(root, name)
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json')))
  const consumer = name === 'world-node' || name === 'web'
  const legacy = consumer && usesLegacyArchives(pkg, pins.files)
  if (consumer && !legacy) checkConsumer(pkg, JSON.parse(readFileSync(join(cwd, 'package-lock.json'))))
  if (legacy) {
    if (!prepared) {
      run(['scripts/prepare.mjs', out])
      prepared = true
    }
    for (const file of Object.keys(pins.files)) {
      const from = join(out, file)
      const to = join(cwd, file)
      if (!existsSync(to)) copyFileSync(from, to, constants.COPYFILE_EXCL)
      else if (!readFileSync(to).equals(readFileSync(from)))
        throw Error('Existing archive differs. Check before replacing ' + to)
    }
  }
  run([process.env.npm_execpath, 'ci', '--ignore-scripts'], cwd)
}
