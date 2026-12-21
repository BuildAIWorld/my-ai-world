import { spawn } from 'node:child_process'

const children = ['web', 'world-node'].map((name) =>
  spawn(process.execPath, [process.env.npm_execpath, 'run', 'dev'], {
    cwd: new URL('../../' + name + '/', import.meta.url),
    stdio: 'inherit',
    detached: process.platform !== 'win32',
  }),
)
let stopping = false
function stop(code) {
  if (stopping) return
  stopping = true
  process.exitCode = code
  for (const child of children) {
    if (!child.pid || child.exitCode !== null || child.signalCode) continue
    if (process.platform === 'win32') child.kill()
    else process.kill(-child.pid, 'SIGTERM')
  }
}
for (const child of children) {
  child.once('error', () => stop(1))
  child.once('exit', (code) => stop(code ?? 1))
}
process.once('SIGINT', () => stop(0))
process.once('SIGTERM', () => stop(0))
