import { spawn } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const task = process.argv[2]
const root = fileURLToPath(new URL('../../', import.meta.url))
const manifest = new URL('../../package.json', import.meta.url)
if (!existsSync(manifest) || !process.env.npm_execpath) {
  throw Error('Use npm run dev or npm start alongside the local game workspace at ' + root)
}
const parent = JSON.parse(readFileSync(manifest, 'utf8'))
if (
  !['dev', 'start'].includes(task) ||
  parent.name !== 'my-ai-world' ||
  !parent.scripts?.[task] ||
  !['web', 'world-node'].every((name) => parent.workspaces?.includes(name))
) {
  throw Error('Expected the local My AI World game workspace at ' + root)
}
const child = spawn(process.execPath, [process.env.npm_execpath, 'run', task], {
  cwd: root,
  stdio: 'inherit',
})
child.on('exit', (code) => {
  process.exitCode = code ?? 1
})
