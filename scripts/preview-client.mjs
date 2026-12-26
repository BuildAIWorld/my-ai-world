import { spawn } from 'node:child_process'
import {
  readdirSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

if (
  process.argv.length !== 3 ||
  process.argv[2] !== '--direct' ||
  process.env.VARA_WORLD !== undefined ||
  (process.env.VARA_NETWORK !== undefined && process.env.VARA_NETWORK !== 'dev')
) throw Error('Direct preview accepts only local DEV with --direct')
if (process.env.MAW_DIRECT_ALT === '1' || process.env.MAW_DIRECT_DEMO === '1')
  throw Error('Temporary worlds and demo signers are disabled.')
process.env.VARA_NETWORK = 'dev'
const root = fileURLToPath(new URL('../../', import.meta.url))
const web = join(root, 'web')
const resolveWeb = createRequire(join(web, 'package.json')).resolve
const port = 4177
async function available(port) {
  await new Promise((resolve, reject) => {
    const server = createServer()
    server.once('error', () => reject(Error('Local preview port is busy: ' + port)))
    server.listen(port, '127.0.0.1', () => server.close(resolve))
  })
}
await available(port)
const scratch = mkdtempSync(join(tmpdir(), 'myaiworld-preview-'))
let stopping = false,
  child,
  finish
function stop() {
  stopping = true
  child?.kill('SIGTERM')
  finish?.()
}
process.once('SIGTERM', stop)
process.once('SIGINT', stop)
async function run(cwd, args, capture = false) {
  if (stopping) throw Error('Preview stopped')
  return new Promise((resolve, reject) => {
    let output = ''
    child = spawn(process.execPath, args, {
      cwd,
      stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
    })
    child.stdout?.on('data', (chunk) => (output += chunk))
    child.once('error', reject)
    child.once('exit', (code) => {
      child = undefined
      if (code !== 0 || stopping) reject(Error('Preview step stopped: ' + args.join(' ')))
      else resolve(output.trim())
    })
  })
}
const npm = (cwd, ...args) => run(cwd, [process.env.npm_execpath, ...args])
async function resources() {
  const { sample, packer, installOfficial } = await import(
    pathToFileURL(resolveWeb('@myaiworld/assets/node'))
  )
  const stage = join(scratch, 'stage')
  const output = join(scratch, 'resources')
  mkdirSync(stage)
  mkdirSync(output)
  const pack = (script, files, ...flags) =>
    run(web, [
      packer(script),
      ...flags,
      '1',
      stage,
      ...Object.entries(files).map(([key, path]) => {
        const [group, id] = path.split('/')
        return key + '=' + sample(group, id)
      }),
    ])
  await pack('group', { red: 'buildings/cottage-1', blue: 'buildings/cottage-2' })
  await pack(
    'models',
    { pine: 'resources/pine-seasonal', maple: 'resources/maple-seasonal' },
    '--seasonal',
  )
  await pack('landscape', {
    ground: 'terrain/ground',
    slate: 'resources/slate',
    ochre: 'resources/ochre',
  })
  await pack('mountains', { spire: 'terrain/spire', mesa: 'terrain/mesa' })
  await pack(
    'water',
    Object.fromEntries(
      ['default', 'river', 'lake', 'sea', 'ocean'].map((k) => [k, 'terrain/' + k]),
    ),
  )
  const digest = await run(
    web,
    ['--import', 'tsx', 'test/preview.ts', stage, join(scratch, 'preview.html')],
    true,
  )
  installOfficial(stage, output, digest)
  return output
}
const publicRoot = join(web, '.local/foundation')
async function build() {
  await npm(join(root, 'my-ai-world'), 'run', 'build:client')
  const resourceRoot = await resources()
  const dest = join(publicRoot, 'resources')
  mkdirSync(dest)
  for (const name of readdirSync(resourceRoot)) {
    const file = /^[a-f0-9]{64}$/.test(name) ? name + '.json' : name
    cpSync(join(resourceRoot, name), join(dest, file))
  }
}
async function previewCurrent() {
  // Reuse the verified local world. This path never launches Gear or submits a transaction.
  process.env.MAW_STATIC_BUILD = '1'
  await build()
  await run(web, ['test/verify-dev.mjs'])
  if (stopping) return
  const { preview } = await import(pathToFileURL(resolveWeb('vite')))
  const server = await preview({
    configFile: false,
    root: web,
    appType: 'mpa',
    build: { outDir: publicRoot },
    preview: { host: '127.0.0.1', port, strictPort: true },
  })
  try {
    console.log('Static DEV · http://127.0.0.1:' + port + '/#/vara')
    if (!stopping) await new Promise((resolve) => { finish = resolve })
  } finally {
    await server.close()
  }
}

try {
  await previewCurrent()
} catch (error) {
  if (!stopping) throw error
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
