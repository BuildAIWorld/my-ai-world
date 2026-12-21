# My AI World

**English** · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![A bridge links two villages across a river between snowy and tropical shores.](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

My AI World is a simulation game where each blockchain represents a continent. On Vara, the first continent, you can explore the Unclaimed Lands, buy a plot with test tokens and gather resources. The local development world runs on Vara DEV.

[Visit the website](https://buildaiworld.github.io/) · [Run the game locally](https://github.com/devilyouwei/my-ai-world#quick-start) · [Read the project documentation](https://github.com/BuildAIWorld/docs)

## Quick start

This is the project hub for [BuildAIWorld](https://github.com/BuildAIWorld). It records compatible repository versions and checks local development setups. To try the game, use the [game setup guide](https://github.com/devilyouwei/my-ai-world#quick-start). Keep that checkout separate from this one. Both repositories use the same directory name by default.

To check the development tools, run the following in the directory that will hold your projects. You need Git, Node.js 24 and npm.

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

The tooling tests use temporary local repositories. They do not require sibling checkouts, a wallet or a running chain.

## Working with sibling repositories

The [manifest](repositories.json) pins five repositories. Each has its own history and dependencies. Commands that clone missing repositories use GitHub SSH access. For example, run these commands from `my-ai-world/` to check out the simulations alongside this repository.

```sh
npm run checkout -- experiments
npm run status -- experiments
```

A successful status line shows the path, branch, commit, and `clean`. Install each project's dependencies in its own directory. Git is optional in the common parent.

| Sibling | Purpose |
| --- | --- |
| [docs](https://github.com/BuildAIWorld/docs) | Shared requirements, designs, and verification records |
| [blockchain](https://github.com/BuildAIWorld/blockchain) | Vara programs, SDK, and chain tools |
| [packages](https://github.com/BuildAIWorld/packages) | Protocol and offline game calculations |
| [council](https://github.com/BuildAIWorld/council) | World Council interface |
| [experiments](https://github.com/BuildAIWorld/experiments) | Reproducible simulations and demos |

### Full workspace checks

| Command | Behavior |
| --- | --- |
| `npm run status` | Read all five checkouts. Missing, dirty, or mismatched repositories produce a nonzero exit. |
| `npm run checkout` | Clone missing repositories over SSH and validate existing ones. Requires access to all five. |
| `npm run check` | Run tests, check directory guides across repositories, and validate all pins. |

**Existing checkouts are left untouched.** If a new checkout needs an older commit, the tool checks it out with a detached HEAD. Create a branch before editing. If a working tree differs from its pin, inspect it with `git -C ../experiments status -sb` or the equivalent for that repository.

## Running the game from an existing setup

`npm run dev` and `npm start` delegate to the original parent game project. They require that project's package manifest, installed dependencies, and the appropriate game build. The game components `web`, `assets`, and `world-node` live in that parent project. If you only need to play, follow the [local game instructions](https://github.com/devilyouwei/my-ai-world#quick-start).

## Maintaining the manifest

Verify that the proposed commit is available on its repository's `main` branch. Test the combination in clean checkouts before updating the pin. Keep local configuration, wallet material, and runtime state outside Git. See the [script guide](scripts/README.md) and [contributor instructions](AGENTS.md).

## License

[GNU GPL v3.0 or later with the Classpath exception 2.0](LICENSE)

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
