<h1 align="center">
  <img src="assets/system/static/logo.svg" width="78" align="middle" alt="" /><img src="assets/system/static/wordmark.svg" width="222" align="middle" alt="My AI World" />
</h1>

![A short wooden bridge crosses a narrow river between forest and volcano villages. Snowy and tropical shores peek into opposite corners.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

<p align="center"><em>Let AI build the World on Blockchain.</em></p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

**MyAIWorld** is both a fascinating thought experiment and a fun game. It aims to build a true metaverse — a digital world that mirrors real-world production, economic activity, and social governance through AI and blockchain.

**MyAIWorld** will launch on **[Vara Network](https://vara.network/)**. Each blockchain represents a continent, and **Vara** will be the first. Here, players will create a world of their own. They start with no countries or borders and need no passport to explore, buy land, or gather resources. In time, residents will be able to found countries together.

## World Philosophy

- **AI Drives Development** — The entire project is developed by AI (**OpenAI Codex**).
- **Blockchain Provides the World's Infrastructure** — The economy, asset ownership, transaction settlement, and social governance are built on decentralized blockchain networks.
- **AI Powers Production** — All resources and assets in the world are created by AI. Players can design and customize their own digital assets using natural language.
- **Humans Design and Decide** — Developers design the rules of the world, while players decide how to live, create, and trade. Humans provide imagination and judgment. AI handles production and execution.

**Humans define the world. AI creates it. Blockchain governs it.**

**Playable today on local Vara DEV.** The [Unclaimed Lands](http://127.0.0.1:5173/vara) have no national government. Individual plots can still be privately owned. The four principles above describe our vision for the full game.

## Quick start

Use **macOS or Linux** on arm64 or x64 with **Node.js 24**, npm, Git, curl, and tar with xz support. To deploy the contracts on a fresh chain, install [stable Rust with rustup](https://rustup.rs/) and Cargo.

### 1. Start the local world

From the parent workspace, use an SSH identity with read access to both private repositories.

```sh
node scripts/checkout.mjs
npm ci
npm run dev
```

The first run downloads [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1), verifies its SHA-256 checksum, and starts a local node, API, and web app. The default setup needs no `.env` file or seed phrase.

Leave this terminal running. Open [Vara](http://127.0.0.1:5173/vara) and check for **Vara DEV** and **TVARA**. If startup fails, check that ports 5173, 3001, and 9944 are available.

### 2. Deploy the genesis contract

In a second terminal, run these commands from the repository root on a fresh chain or after changing contracts.

```sh
rustup target add wasm32v1-none
npm run vara:genesis
```

This builds or reuses the [Wilderness program](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) for the whole continent. Open [Unclaimed Lands](http://127.0.0.1:5173/vara) and look for 12 origins. You can browse as a guest. The old Aurora and Solara programs have separate inventories and ownership records. They are not required for this world.

### 3. Fund a player and sign in

Connect a Vara-compatible browser wallet that supports message and transaction signing. Use a development account and replace the placeholder below with its **public address** to receive 50 local TVARA.

```sh
npm run vara:fund -- YOUR_PUBLIC_ADDRESS
```

Sign the free login message. Your wallet address identifies you on this chain. Register your character on any explored plain, including private land, for a one-time 1 TVARA birth fee before buying or exploring. Your birthplace is permanent. Each transaction requires a separate signature. Leave room for network fees and the minimum balance.

The sender deposits 1 TVARA to transfer a character. The fee settles on acceptance and returns in full on cancellation, refusal or expiry. The project receives half of each successful birth or transfer fee. The other half is locked in a contract without withdrawals.

Press **Ctrl+C** in the first terminal to stop the services. Chain data persists in `blockchain/vara/.local/`. Run `npm run dev` to return to the same world.

## How to play on Vara DEV

### Find a starting point

Open [the world map](http://127.0.0.1:5173/), enter Vara, and choose an origin. The map shows real coordinates. Select a revealed plot for a rotatable 3D preview. Zoom in and choose a `+` along the frontier to explore.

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

Run `npm run experiments:blueprint` to try the [blueprint prototype](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md). It encodes a room with two instances of the same table design in 214 bytes and reconstructs it from 18 boxes. This experiment runs outside the game.

[Planned features](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#planned-features)

## Developer guide

Read [AGENTS.md](AGENTS.md) and the README covering the target module before editing. Small subdirectories may use their parent guide. The root coordinates workspaces, build commands and project documentation.

| Directory | Responsibility |
| --- | --- |
| [assets](assets/README.md) | Developer-maintained game assets and separate directories for future organization submissions |
| [packages](https://github.com/BuildAIWorld/packages/blob/main/README.md) | [Offline game algorithms](https://github.com/BuildAIWorld/packages/blob/main/game-core/README.md) and [shared protocols](https://github.com/BuildAIWorld/packages/blob/main/protocol/README.md) |
| [blockchain](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) | Chain adapters, transaction submission, authoritative validation and settlement |
| [web](web/README.md) | User interaction, rendering and application coordination |
| [council](council/README.md) | Council, a planned static site for public suggestions and role-based project governance. Both sections are open to visitors. Documentation only |
| [world-node](world-node/README.md) | Off-chain API, sessions, private originals and authorized caches |
| [experiments](experiments/README.md) · `npm run experiments:world` | Offline simulations and prototypes with independent tests and builds |
| [scripts](scripts/README.md) · [CI](.github/README.md) | Workspace tooling and automation |
| [docs](https://github.com/BuildAIWorld/docs/blob/main/README.md) | Requirements, designs, progress, completed work, changes and notes |

| Command | Purpose |
| --- | --- |
| `npm test` | Run the offline test suite without a node |
| `npm run check` | Type-check, build, and run offline tests |
| `npm run vara:node` | Keep a local node running across app restarts |
| `npm run vara:contract -- --genesis` | Test the genesis contract and generate SDK bindings |
| `npm run vara:genesis:test` | Test exploration, purchases, and gathering on an isolated instance on a running local chain |
| `npm run build` then `npm start` | Serve the built app and API on [port 3001](http://127.0.0.1:3001/) |

Use [API health](http://127.0.0.1:3001/api/health) to check the world node and [Vara status](http://127.0.0.1:3001/api/networks/vara) to inspect the connected chain. Public testnet and mainnet support network checks and navigation only. See the [network setup guide](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md) and [environment example](.env.example) for RPC settings and local contract tests.

The [React and Babylon.js client](web) connects to the [Fastify API](world-node/src/api) and [Vara SDK and contracts](https://github.com/BuildAIWorld/blockchain/tree/main/vara). Shared [protocol types](https://github.com/BuildAIWorld/packages/tree/main/protocol) and [game rules](https://github.com/BuildAIWorld/packages/tree/main/game-core) live in separate packages. The [world node](world-node) handles player-side storage. Start with the [documentation index](https://github.com/BuildAIWorld/docs/blob/main/README.md). The [architecture guide](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md) and [design documents](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md) are in Chinese.

## Acknowledgments

Special thanks to the [Vara Network](https://vara.network/) team and community for the network behind our first continent. The [Gear node and runtime](https://github.com/gear-tech/gear) let us run a complete local chain and test the journey from discovering a plot to preparing it for construction.

## License

MyAIWorld uses the [GNU General Public License v3.0 or later with the Classpath exception 2.0](LICENSE), following [Gear’s licensing terms](https://github.com/gear-tech/gear/blob/master/LICENSE).

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
