# My AI World

<p align="center"><img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/logo.svg" width="78" alt="" /> <img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/wordmark.svg" width="222" alt="My AI World" /></p>

**English** · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![A bridge links two villages across a river between snowy and tropical shores.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

**My AI World** is both a fascinating thought experiment and a fun game. It aims to build a true metaverse — a digital world that mirrors real-world production, economic activity, and social governance through AI and blockchain.

**My AI World** will launch on **[Vara Network](https://vara.network/)**. Each blockchain represents a continent, and **Vara** will be the first. Here, players will create a world of their own. They start with no countries or borders and need no passport to explore, buy land, or gather resources. In time, residents will be able to found countries together.

[Visit the website](https://buildaiworld.github.io/) · [Run the game locally](#game) · [Read the project documentation](https://github.com/BuildAIWorld/docs)

## World Philosophy

- **AI Drives Development** — The entire project is developed by AI (**OpenAI Codex**).
- **Blockchain Provides the World's Infrastructure** — The economy, asset ownership, transaction settlement, and social governance are built on decentralized blockchain networks.
- **AI Powers Production** — All resources and assets in the world are created by AI. Players can design and customize their own digital assets using natural language.
- **Humans Design and Decide** — Developers design the rules of the world, while players decide how to live, create, and trade. Humans provide imagination and judgment. AI handles production and execution.

**Humans define the world. AI creates it. Blockchain governs it.**

**Playable today on local Vara DEV.** The [Unclaimed Lands](http://127.0.0.1:3001/vara) have no national government. Individual plots can still be privately owned. The four principles above describe our vision for the full game.

## Quick start

Use **macOS or Linux** on arm64 or x64 with **Node.js 24**, npm, Git, curl, and tar with xz support. To deploy the contracts on a fresh chain, install [stable Rust with rustup](https://rustup.rs/) and Cargo.

Use a fresh parent directory, Node 24.18.0 and npm 11.16.0. The commands below fetch the four public game repositories over HTTPS. Keep game-build outside the checkouts. It stores the local development chain.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## Run the game locally

### 1. Start the local world

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

The first run downloads [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1), verifies its SHA-256 checksum, and starts a local node, API, and web app. The default setup needs no `.env` file or seed phrase.

Leave this terminal running. Open [Vara](http://127.0.0.1:3001/vara) and check for **Vara DEV** and **TVARA**. If startup fails, check that ports 5173, 3001, and 9944 are available.

A fresh chain needs a separate [genesis deployment](https://github.com/BuildAIWorld/blockchain/tree/main/vara) for gameplay. On later starts set `VARA_PACKAGE` and run `npm start`. For Vite development use `npm run dev` on port 5173.

### 2. Deploy the genesis contract

> Use a disposable local chain. Deployment writes `vara/sdk/genesisDeployment.ts` in the blockchain checkout. The client uses the SDK pinned in [game.json](game.json). A new address or interface version requires a matching SDK package and client build. Restarting the server alone will not update the client.

In a second terminal, run these commands from the repository root on a fresh chain or after changing contracts.

```sh
rustup target add wasm32v1-none
npm --prefix ../blockchain ci
npm --prefix ../blockchain/vara run genesis
```

This builds or reuses the [Wilderness program](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) for the whole continent. Open [Unclaimed Lands](http://127.0.0.1:3001/vara) and look for 12 origins. You can browse as a guest. The old Aurora and Solara programs have separate inventories and ownership records. They are not required for this world.

### 3. Fund a player and sign in

Connect a Vara-compatible browser wallet that supports message and transaction signing. Use a development account and replace the placeholder below with its **public address** to receive 50 local TVARA.

```sh
npm --prefix ../blockchain/vara run fund -- YOUR_PUBLIC_ADDRESS
```

Sign the free login message. Your wallet address identifies you on this chain. Register your character on any explored plain, including private land, for a one-time 1 TVARA birth fee before buying or exploring. Your birthplace is permanent. Each transaction requires a separate signature. Leave room for network fees and the minimum balance.

The sender deposits 1 TVARA to transfer a character. The fee settles on acceptance and returns in full on cancellation, refusal or expiry. The project receives half of each successful birth or transfer fee. The other half is locked in a contract without withdrawals.

Press **Ctrl+C** in the first terminal to stop the services. Chain data persists in `$VARA_PACKAGE/.local/`. Run `npm start` to return to the same world.

## Standalone Vara game

Run `npm run preview:direct` with the existing DEV node on port 9944 to serve the game at [127.0.0.1:4177](http://127.0.0.1:4177/#/vara). Players see the confirmed locations of residents and can sign public messages on their current plot. See [dependencies, ports and testnet build](scripts/README.md#standalone-game).

## Local development client

For the newer deployment 23 game in a full workspace, use [the isolated preview](scripts/README.md#disposable-game-preview). It adds on-chain travel, connected exploration batches of up to ten, a separate four-plot purchase limit and public weather. Regular deployments have no workshop authorization by default. This local workflow requires the matching sources and contract artifacts. The pinned release instructions below describe the older world.

## How to play on Vara DEV

### Find a starting point

Open [the world map](http://127.0.0.1:3001/), enter Vara, and choose an origin. The map shows real coordinates. Select a revealed plot for a rotatable 3D preview. Zoom in and choose a `+` along the frontier to explore.

The first area spans 256 × 256 plots. Each of 12 randomly placed origins reveals a 3 × 3 patch, so **108 plots** start out for sale. The contract opens more regions as players explore. Land and resources have fixed limits across the continent.

### Explore, then decide whether to buy

**If you discover a plot for sale, you get the first chance to buy it. Ownership starts when the purchase is confirmed.** Public land stays open to everyone. The following values apply to the [local DEV contract](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) only. Network fees are separate.

| Action | Rules on local DEV |
| --- | --- |
| Explore | Select 1–4 plots. Each must share an edge with previously revealed land. Pay 0.01 TVARA per plot upfront. |
| Settle a round | The first entry starts an 8-block window. Up to 8 accounts can enter once each. Each plot has one discoverer. Other entrants get that plot’s fee back. |
| Buy land | A newly discovered plot for sale is reserved for its discoverer for 200 blocks. After that, anyone can buy it. Starting plots are open immediately. |
| Confirm a purchase | Pay 1 TVARA per plot for 1–4 plots. The entire purchase succeeds or the payment is refunded. Skipping a purchase does not refund a successful discovery. |

**My land** lists your holdings and purchase rights. After reconnecting, check the latest receipt before resubmitting. The contract locks all exploration fees and half of first-sale proceeds for a future burn. The other half goes to the project. **No tokens are burned in DEV.**

### Visit, gather, and prepare land

Choose **Enter plot** on a revealed plot. Switch between the overview and third-person walking, inspect neighboring land, and select a tree or ore deposit. You can share a plot using its coordinates at `/vara/land/<x>/<z>`.

- **Gather.** Collect one unit of wood or ore per action on public land or your own plots. Unsold land is off limits. Resources are finite, and your inventory follows your wallet across Vara.
- **Prepare land.** Spend 2 wood and 1 ore to prepare an owned plot at elevation 1–3. Each plot can be prepared once. Building on it is a future feature.

### Custom designs · offline prototype

```sh
npm run checkout -- experiments
npm --prefix ../experiments ci
```

Run `npm --prefix ../experiments run blueprint` to try the [blueprint prototype](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md). It encodes a room with two instances of the same table design in 214 bytes and reconstructs it from 18 boxes. This experiment runs outside the game.

## Planned features

> These are design goals. Local DEV locks funds and does not burn tokens. [Planned features](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#planned-features)

### From settlements to countries

- **[Founding a country](https://github.com/BuildAIWorld/docs/blob/main/notes/founding.md).** Residents will be able to sign a charter together. Founding a country changes jurisdiction while preserving existing titles and resource limits. The requirements for founding are still under review.
- **[Passports and citizenship](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/identity/world-passport.md).** Each country will issue its own passports and currency and manage its treasury. A passport will let you represent a country in territorial expansion. Independent exploration will remain open to everyone.
- **[Governance](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/governance/fiscal-governance.md).** In democratic countries, eligible citizens will vote on taxes and presidential pay. Voting will require a stake and a valid passport held for a minimum period. Thresholds are still under review.
- **[A persistent world](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/world/continent.md).** The goal is a world that never resets, with verifiable terrain and resource limits fixed at genesis. Public gameplay and additional continents such as Ethereum and BSC are still ahead.

### Building and trade

- **[AI construction](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-b-building.md).** Describe a house, room, or piece of furniture. Preview the blueprint across adjoining plots, check material costs, and sign to build. Reusable designs can be shared through [player-run nodes](https://github.com/BuildAIWorld/docs/blob/main/notes/neighborhood.md).
- **[Trade and ownership](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-a-world.md).** Sell resources and finished goods. Permanent structures transfer with the land. Movable items retain their own ownership records.

### [The player economy](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/economy/economy.md)

Players will use the native currency of their continent (VARA on Vara) to buy AI Token and pay for model usage based on input and output tokens. Construction and goods will be priced in national currencies. For example, you could design a table, build it with wood you gathered, and sell it to fund another project.

On Vara, the native token will pay for passports, exploration, and network fees. The design calls for burning the entire **0.01 VARA** fee for each newly revealed plot. A country’s passport revenue, government land sales, and taxes will go to its treasury.

## Developer guide

Read [AGENTS.md](AGENTS.md) and the README covering the target module before editing. Small subdirectories may use their parent guide. The root coordinates workspaces, build commands and project documentation.

| Command | Purpose |
| --- | --- |
| `npm test` | Test the workspace scripts and check this repository’s directory guides |
| `npm run check:game` | Type-check, build, and run offline tests |
| `node "$VARA_PACKAGE/node/runtime.mjs" node` | Keep a local node running across app restarts |
| `npm --prefix ../blockchain/vara run contract -- --genesis` | Test the genesis contract and generate SDK bindings |
| `npm --prefix ../blockchain/vara run genesis:test` | Test exploration, purchases, and gathering on an isolated instance on a running local chain |
| `npm run check:game` then `npm start` | Serve the built app and API on [port 3001](http://127.0.0.1:3001/) |

Use [API health](http://127.0.0.1:3001/api/health) to check the world node and [Vara status](http://127.0.0.1:3001/api/networks/vara) to inspect the connected chain. Public testnet and mainnet support network checks and navigation only. See the [network setup guide](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md) and [environment example](.env.example) for RPC settings and local contract tests.

The [React and Babylon.js client](https://github.com/BuildAIWorld/web) connects to the [Fastify API](https://github.com/BuildAIWorld/world-node/tree/main/src/api) and [Vara SDK and contracts](https://github.com/BuildAIWorld/blockchain/tree/main/vara). Shared [protocol types](https://github.com/BuildAIWorld/packages/tree/main/protocol) and [game rules](https://github.com/BuildAIWorld/packages/tree/main/game-core) live in separate packages. The [world node](https://github.com/BuildAIWorld/world-node) handles player-side storage. Start with the [documentation index](https://github.com/BuildAIWorld/docs/blob/main/README.md). The [architecture guide](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md) and [design documents](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md) are in Chinese.

[Experiments](https://github.com/BuildAIWorld/experiments) · `npm --prefix ../experiments run world` · `npm --prefix ../experiments test`

[Website](https://github.com/BuildAIWorld/buildaiworld.github.io) · [Council](https://github.com/BuildAIWorld/council) · [Assets](https://github.com/BuildAIWorld/assets) · [CI](.github/workflows/README.md) · [AGENTS.md](AGENTS.md)

See the [script guide](scripts/README.md) for package verification and runtime configuration.

## Working with sibling repositories

The [manifest](repositories.json) pins eight repositories. Each has its own history and dependencies. `checkout:game` uses HTTPS. The general `checkout` command uses GitHub SSH. For example, run these commands from `my-ai-world/` to check out the simulations alongside this repository.

```sh
npm run checkout -- experiments
npm run status -- experiments
```

A successful status line shows the path, branch, commit, and `clean`. Install each project's dependencies in its own directory. Git is optional in the common parent.

| Sibling | Purpose |
| --- | --- |
| [docs](https://github.com/BuildAIWorld/docs) | Shared requirements, designs, and verification records |
| [blockchain](https://github.com/BuildAIWorld/blockchain) | Vara programs, SDK, and chain tools |
| [assets](https://github.com/BuildAIWorld/assets) | Official artwork, pack validation and a reserved area for organization submissions. Keep personal work out of Git |
| [world-node](https://github.com/BuildAIWorld/world-node) | Local API, sessions, private storage and resource delivery |
| [web](https://github.com/BuildAIWorld/web) | Browser client and maps |
| [packages](https://github.com/BuildAIWorld/packages) | Protocol and offline game calculations |
| [council](https://github.com/BuildAIWorld/council) | Public forum and project council preview without live signing or publishing |
| [experiments](https://github.com/BuildAIWorld/experiments) | Reproducible simulations and demos |

### Full workspace checks

| Command | Behavior |
| --- | --- |
| `npm run status` | Read all eight checkouts. Missing, dirty, or mismatched repositories produce a nonzero exit. |
| `npm run checkout` | Clone missing repositories over SSH and validate existing ones. Requires access to all eight. |
| `npm run check` | Run tests, check directory guides across repositories, and validate all pins. |

**Existing checkouts are left untouched.** If a new checkout needs an older commit, the tool checks it out with a detached HEAD. Create a branch before editing. If a working tree differs from its pin, inspect it with `git -C ../experiments status -sb` or the equivalent for that repository.

## Maintaining the manifest

Verify that the proposed commit is available on its repository's `main` branch. Test the combination in clean checkouts before updating the pin. Keep local configuration, wallet material, and runtime state outside Git. See the [script guide](scripts/README.md) and [contributor instructions](AGENTS.md).

## Acknowledgments

Special thanks to the [Vara Network](https://vara.network/) team and community for the network behind our first continent. The [Gear node and runtime](https://github.com/gear-tech/gear) let us run a complete local chain and test the journey from discovering a plot to preparing it for construction.

## License

My AI World uses the [GNU General Public License v3.0 or later with the Classpath exception 2.0](LICENSE), following [Gear’s licensing terms](https://github.com/gear-tech/gear/blob/master/LICENSE).

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
