// Transitional local SDK transport. The old game.json archives belong to the pinned stack.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { constants, copyFileSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
export const artwork = 'myaiworld-assets-1.0.0.tgz'

export function prepareArtwork(name = 'web') {
  if (!['web', 'council', 'website'].includes(name)) throw Error('Unknown SDK consumer')
  const cwd = join(root, name)
  const read = (file) => JSON.parse(readFileSync(join(cwd, file), 'utf8'))
  const entry = read('package-lock.json').packages['node_modules/@myaiworld/assets']
  if (
    read('package.json').dependencies['@myaiworld/assets'] !== 'file:' + artwork ||
    entry?.resolved !== 'file:' + artwork ||
    entry.version !== '1.0.0' ||
    !entry.integrity?.startsWith('sha512-')
  ) throw Error('Expected the locked local Assets SDK')
  const target = join(cwd, artwork)
  const verify = (file) => {
    const digest = createHash('sha512').update(readFileSync(file)).digest('base64')
    if ('sha512-' + digest !== entry.integrity) throw Error('Assets SDK mismatch: ' + file)
  }
  if (existsSync(target)) return verify(target)
  const archive = execFileSync('npm', ['run', '--silent', 'sdk:pack'], {
    cwd: join(root, 'assets'),
    encoding: 'utf8',
  }).trim()
  verify(archive)
  copyFileSync(archive, target, constants.COPYFILE_EXCL)
}

if (import.meta.main) prepareArtwork(process.argv[2])
