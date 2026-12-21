import { resolve } from 'node:path'
import { runWithNetwork } from '@myaiworld/vara/runtime'

const [task, ...options] = process.argv.slice(2)
if (task === 'start') process.env.WEB_DIST = resolve('web/dist')
await runWithNetwork(task, options, {
  dev: [
    'concurrently',
    '-k',
    '-n',
    'packages,api,web',
    'tsc -b packages/protocol packages/game-core blockchain/vara --watch --preserveWatchOutput',
    'npm run dev -w @myaiworld/world-node',
    'npm run dev -w @myaiworld/web',
  ],
  start: [process.execPath, 'world-node/dist/index.js'],
})
