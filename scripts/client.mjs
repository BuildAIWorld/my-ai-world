import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prepareArtwork } from './asset-sdk.mjs'

if (process.argv.length !== 2) throw Error('Unexpected package override. Use the Web lockfile.')
const cwd = fileURLToPath(new URL('../../web/', import.meta.url))
const read = (file) => JSON.parse(readFileSync(join(cwd, file), 'utf8'))
const pkg = read('package.json')
const locked = read('package-lock.json').packages['node_modules/@myaiworld/vara']
if (
  pkg.name !== '@myaiworld/web' ||
  !locked?.integrity ||
  !locked.resolved.startsWith('https://registry.npmjs.org/@myaiworld/vara/') ||
  pkg.dependencies['@myaiworld/vara'] !== locked.version
)
  throw Error('Expected a pinned registry SDK')
prepareArtwork()
const npm = (...args) =>
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd, stdio: 'inherit' })
npm('ci', '--ignore-scripts', '--no-audit', '--no-fund', '--prefer-offline')
if (process.env.MAW_STATIC_BUILD === '1') {
  npm('run', 'typecheck')
  npm('run', 'build:static')
  npm('test')
} else npm('run', 'check')
