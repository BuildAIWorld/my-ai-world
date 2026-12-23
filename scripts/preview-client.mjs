import { spawn } from 'node:child_process'
import {
  readFileSync,
  readdirSync,
  realpathSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
} from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const testnet = process.argv[2] === '--test'
const direct = testnet || (process.argv.length === 3 && process.argv[2] === '--direct')
if (testnet) {
  if (
    process.argv.length !== 4 ||
    (process.env.VARA_NETWORK && process.env.VARA_NETWORK !== 'test')
  )
    throw Error('Expected one verified testnet manifest path')
} else if (
  (!direct && process.argv.length !== 2) ||
  (process.env.VARA_NETWORK && process.env.VARA_NETWORK !== 'dev')
)
  throw Error('The disposable client preview accepts only local DEV and no arguments')
process.env.VARA_NETWORK = testnet ? 'test' : 'dev'
const root = fileURLToPath(new URL('../../', import.meta.url))
const adapter = join(root, 'blockchain/vara')
const local = (path) => import(pathToFileURL(join(root, path)))
async function available(port) {
  await new Promise((resolve, reject) => {
    const server = createServer()
    server.once('error', () => reject(Error('Local preview port is busy: ' + port)))
    server.listen(port, '127.0.0.1', () => server.close(resolve))
  })
}
const current = direct && !testnet
const port = direct ? 4177 : 3001
if (current && (process.env.MAW_DIRECT_ALT === '1' || process.env.MAW_DIRECT_DEMO === '1'))
  throw Error('This preview uses the current DEV world. Temporary worlds and demo signers are disabled.')
if (!testnet) {
  if (!current) await available(9944)
  await available(port)
}
const scratch = mkdtempSync(join(tmpdir(), 'myaiworld-preview-'))
const vara = current ? adapter : join(realpathSync(scratch), 'vara')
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
  const stage = join(scratch, 'stage')
  const output = join(scratch, 'resources')
  mkdirSync(stage)
  mkdirSync(output)
  const pack = (script, files, ...flags) =>
    run(root, [
      'assets/schemas/pack-' + script + '.mjs',
      ...flags,
      '1',
      stage,
      ...Object.entries(files).map(([key, path]) => key + '=assets/system/' + path + '.json'),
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
    join(root, 'web'),
    ['--import', 'tsx', 'test/preview.ts', stage, join(scratch, 'preview.html')],
    true,
  )
  await run(root, ['assets/schemas/official.mjs', stage, output, digest])
  return output
}
const publicRoot = join(
  root,
  testnet ? 'web/.local/testnet' : 'web/.local/foundation',
)
async function build() {
  await npm(join(root, 'my-ai-world'), 'run', 'build:client', '--', vara)
  const resourceRoot = await resources()
  if (direct) {
    const dest = join(publicRoot, 'resources')
    mkdirSync(dest)
    for (const name of readdirSync(resourceRoot)) {
      const file = /^[a-f0-9]{64}$/.test(name) ? name + '.json' : name
      cpSync(join(resourceRoot, name), join(dest, file))
    }
  }
  return resourceRoot
}
async function previewCurrent() {
  // Reuse the verified local world. This path never launches Gear or submits a transaction.
  const sdk = join(adapter, 'dist')
  if (process.env.MAW_FOUNDATION_SDK_DIR && resolve(process.env.MAW_FOUNDATION_SDK_DIR) !== sdk)
    throw Error('preview:direct requires the workspace DEV distribution')
  process.env.MAW_FOUNDATION_SDK_DIR = sdk
  process.env.MAW_STATIC_BUILD = '1'
  await npm(adapter, 'run', 'foundation:browser')
  const pin = JSON.parse(readFileSync(join(sdk, 'foundation.world.json'), 'utf8'))
  const { openFoundationGame, gameNetwork } = await local('blockchain/vara/dist/wallet.js')
  const client = await openFoundationGame(pin, gameNetwork.genesis)
  try {
    const frame = await client.snapshot()
    if (frame.deployment !== 28) throw Error('Unexpected DEV deployment')
    console.log('Verified DEV world', pin.world, 'block', frame.block)
  } finally {
    client.close()
  }
  await build()
  if (stopping) return
  const { preview } = await local('web/node_modules/vite/dist/node/index.js')
  const server = await preview({
    configFile: false,
    root: join(root, 'web'),
    appType: 'mpa',
    build: { outDir: publicRoot },
    preview: { host: '127.0.0.1', port, strictPort: true },
  })
  try {
    console.log('Static DEV · http://127.0.0.1:' + port + '/#/vara · RPC 9944')
    if (!stopping) await new Promise((resolve) => { finish = resolve })
  } finally {
    await server.close()
  }
}

async function buildIsolated() {
  await npm(adapter, 'run', 'build')
  await run(adapter, ['scripts/check-foundations.mjs'])
  const { withProjectNode } = await local('blockchain/vara/scripts/project-node.mjs')
  mkdirSync(vara)
  for (const path of ['sdk', 'scripts', 'package.json', 'tsconfig.json'])
    cpSync(join(adapter, path), join(vara, path), { recursive: true })
  symlinkSync(join(adapter, 'contracts'), join(vara, 'contracts'), 'dir')
  symlinkSync(join(root, 'blockchain/node_modules'), join(vara, 'node_modules'), 'dir')
  if (direct) {
    process.env.MAW_DISPOSABLE = vara
    process.env.MAW_STATIC_BUILD = '1'
    await npm(vara, 'run', 'build')
    await run(vara, [
      'scripts/static-game.mjs',
      '--pin',
      resolve(process.env.INIT_CWD ?? process.cwd(), process.argv[3]),
    ])
  } else delete process.env.MAW_STATIC_BUILD
  await npm(vara, 'run', 'build')
  if (testnet) {
    await run(vara, ['scripts/static-game.mjs', '--verify'])
    await build()
    console.log('Static testnet game', publicRoot)
  } else
    await withProjectNode(async (_, node) => {
      const lost = () => {
        if (!stopping) {
          process.exitCode = 1
          stop()
        }
      }
      node.once('exit', lost)
      try {
        console.log('Starting a fresh temporary DEV world. Deployment takes several minutes.')
        await run(vara, ['scripts/genesis.mjs'])
        const resourceRoot = await build()
        await npm(join(root, 'world-node'), 'run', 'build')
        const { createServer } = await local('world-node/dist/api/server.js')
        const app = await createServer({ webRoot: join(root, 'web/dist'), resourceRoot })
        try {
          console.log(
            'Disposable DEV world · ' + (await app.listen({ host: '127.0.0.1', port: 3001 })),
          )
          if (!stopping)
            await new Promise((resolve) => {
              finish = resolve
            })
        } finally {
          await app.close()
        }
      } finally {
        node.off('exit', lost)
      }
    }, 9944)
}

try {
  if (current) await previewCurrent()
  else await buildIsolated()
} catch (error) {
  if (!stopping) throw error
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
