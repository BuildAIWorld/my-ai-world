# My AI World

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

Use a fresh parent directory, Node 24.18.0 and npm 11.16.0. The commands below fetch the four public game repositories over HTTPS. Keep game-build outside the checkouts. It stores the local development chain.

To check the development tools, run the following in the directory that will hold your projects. You need Git, Node.js 24 and npm.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## Run the game locally

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

Open [Vara DEV](http://127.0.0.1:3001/vara). The first start downloads and verifies Gear. A fresh chain needs a separate [genesis deployment](https://github.com/BuildAIWorld/blockchain/tree/main/vara) for gameplay. On later starts set VARA_PACKAGE and run `npm start`. For Vite development use `npm run dev` on port 5173.

See the [script guide](scripts/README.md) for package verification and runtime configuration.

## Working with sibling repositories

The [manifest](repositories.json) pins eight repositories. Each has its own history and dependencies. Commands that clone missing repositories use GitHub SSH access. For example, run these commands from `my-ai-world/` to check out the simulations alongside this repository.

```sh
npm run checkout -- experiments
npm run status -- experiments
```

A successful status line shows the path, branch, commit, and `clean`. Install each project's dependencies in its own directory. Git is optional in the common parent.

| Sibling | Purpose |
| --- | --- |
| [docs](https://github.com/BuildAIWorld/docs) | Shared requirements, designs, and verification records |
| [blockchain](https://github.com/BuildAIWorld/blockchain) | Vara programs, SDK, and chain tools |
| [assets](https://github.com/BuildAIWorld/assets) | Official artwork and pack validation |
| [world-node](https://github.com/BuildAIWorld/world-node) | Local API and resource delivery |
| [web](https://github.com/BuildAIWorld/web) | Browser client and maps |
| [packages](https://github.com/BuildAIWorld/packages) | Protocol and offline game calculations |
| [council](https://github.com/BuildAIWorld/council) | World Council interface |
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

## License

[GNU GPL v3.0 or later with the Classpath exception 2.0](LICENSE)

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
