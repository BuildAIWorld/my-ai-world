import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
const web = resolve(root, 'web')
const packages = resolve(root, 'packages')
const assets = resolve(root, 'assets')
const core = resolve(packages, 'game-core')
const vara = resolve(process.argv[2] ?? resolve(root, 'blockchain/vara'))
if (process.argv.length > 3) throw Error('Expected at most one local Vara source path')
for (const [dir, name] of [
  [vara, 'vara'],
  [packages, 'packages'],
  [core, 'game-core'],
  [assets, 'assets'],
  [web, 'web'],
]) {
  const pkg = JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8'))
  if (pkg.name !== '@myaiworld/' + name) throw Error('Unexpected package in ' + dir)
}
const npm = (cwd, ...args) =>
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd, stdio: 'inherit' })
npm(packages, 'run', 'build')
npm(assets, 'run', 'build')
npm(vara, 'run', 'build')
const stage = mkdtempSync(resolve(tmpdir(), 'maw-client-pack-'))
try {
  const archives = [core, assets, vara].map((cwd) => {
    const args = ['pack', '--json', '--ignore-scripts', '--pack-destination', stage]
    const [pack] = JSON.parse(
      execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd }),
    )
    return { cwd, path: resolve(stage, pack.filename), name: pack.name, files: pack.files }
  })
  npm(
    web,
    'install',
    '--offline',
    '--no-save',
    '--ignore-scripts',
    '--no-audit',
    ...archives.map((a) => a.path),
  )
  for (const { cwd, name, files } of archives) {
    for (const { path } of files.filter((f) => f.path.startsWith('dist/'))) {
      if (
        !readFileSync(resolve(cwd, path)).equals(
          readFileSync(resolve(web, 'node_modules', name, path)),
        )
      )
        throw Error('Installed file mismatch ' + name + '/' + path)
    }
  }
} finally {
  rmSync(stage, { recursive: true, force: true })
}
if (process.env.MAW_STATIC_BUILD === '1') {
  npm(web, 'run', 'typecheck')
  npm(web, 'run', 'build:static')
  npm(web, 'test')
} else npm(web, 'run', 'check')
