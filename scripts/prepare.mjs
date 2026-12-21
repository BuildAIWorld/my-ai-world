// Build only committed inputs. Do not run lifecycle scripts from a sibling worktree.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pins from '../game.json' with { type: 'json' }

// npm includes file modes in tar headers. Keep the locked archives owner-only.
process.umask(0o077)
const root = fileURLToPath(new URL('../../', import.meta.url))
if (!process.argv[2]) throw Error('Supply a fresh output path outside the repositories')
const out = resolve(process.argv[2])
mkdirSync(out, { mode: 0o700 })
const assets = join(out, 'assets')
const sdk = join(out, 'vara')
mkdirSync(assets)
function extract(name, cwd, paths) {
  const input = execFileSync(
    'git',
    ['-C', join(root, name), 'archive', pins[name], '--', ...paths],
    { maxBuffer: 32 * 1024 * 1024 },
  )
  execFileSync('tar', ['-xf', '-'], { input, cwd })
}
extract('assets', assets, ['.'])
extract('blockchain', out, [
  'LICENSE',
  'vara/sdk',
  'vara/tsconfig.json',
  'vara/package.json',
  'vara/node/runtime.mjs',
  'vara/node/gear.mjs',
])
copyFileSync(join(out, 'LICENSE'), join(sdk, 'LICENSE'))
copyFileSync(new URL('./vara-lock.json', import.meta.url), join(sdk, 'package-lock.json'))
const file = join(sdk, 'package.json')
const pkg = JSON.parse(readFileSync(file))
pkg.files = ['dist']
delete pkg.exports['./runtime']
pkg.scripts = { build: 'tsc -b' }
delete pkg.devDependencies.binaryen
writeFileSync(file, JSON.stringify(pkg, null, 2))
for (const cwd of [assets, sdk]) {
  const npm = (...args) => execFileSync('npm', args, { cwd, stdio: 'inherit' })
  npm('ci', '--ignore-scripts', '--no-audit', '--no-fund')
  npm('run', 'build')
  npm('pack', '--silent', '--ignore-scripts', '--pack-destination', out)
}
for (const [name, expected] of Object.entries(pins.files)) {
  const actual = createHash('sha256')
    .update(readFileSync(join(out, name)))
    .digest('hex')
  if (actual !== expected) throw Error('Unexpected package digest for ' + name + ' ' + actual)
}
console.log('Verified game packages in', out)
console.log('VARA_PACKAGE=' + sdk)
