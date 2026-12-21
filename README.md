# My AI World · Workspace

[Repository manifest](repositories.json) · [Commands](#working-with-sibling-repositories) · [CI](.github/workflows/ci.yml) · [License](#license)

Reproduce a tested combination of My AI World repositories on one machine. Workspace checks commit IDs and local changes while each project keeps its own Git history, dependencies, and release process.

## Quick start

Use **Git**, **Node.js 24**, npm, and SSH access to this repository. Run the following from the directory that will contain your projects.

```sh
git clone git@github.com:BuildAIWorld/workspace.git
cd workspace
npm ci
npm test
```

This runs the tooling tests with temporary Git repositories and checks the local directory guides. No sibling checkouts or running nodes are needed.

## Working with sibling repositories

The [manifest](repositories.json) pins five repositories. Clone only those you need. For example, to work on simulations, run these commands from `workspace/`.

```sh
npm run checkout -- experiments
npm run status -- experiments
```

A successful status line shows the path, branch, commit, and `clean`. Install each project's dependencies in its own directory. Git is optional in the common parent.

| Sibling | Purpose | Access |
| --- | --- | --- |
| [docs](https://github.com/BuildAIWorld/docs) | Shared requirements, designs, and verification records | Private |
| [blockchain](https://github.com/BuildAIWorld/blockchain) | Vara programs, SDK, and chain tools | Private |
| [packages](https://github.com/BuildAIWorld/packages) | Protocol and offline game calculations | Public |
| [council](https://github.com/BuildAIWorld/council) | Governance interface specifications | Private |
| [experiments](https://github.com/BuildAIWorld/experiments) | Reproducible simulations and demos | Private |

### Full workspace checks

| Command | Behavior |
| --- | --- |
| `npm run status` | Read all five checkouts. Missing, dirty, or mismatched repositories produce a nonzero exit. |
| `npm run checkout` | Clone missing repositories over SSH and validate existing ones. Requires access to all five. |
| `npm run check` | Run tests, check directory guides across repositories, and validate all pins. |

**Existing checkouts are left untouched.** If a new checkout needs an older commit, the tool checks it out with a detached HEAD. Create a branch before editing. If a working tree differs from its pin, inspect it with `git -C ../experiments status -sb` or the equivalent for that repository.

## Running the game

`npm run dev` and `npm start` delegate to the original parent game project. They require that project's package manifest, installed dependencies, and the appropriate game build. The game components `web`, `assets`, and `world-node` are outside this checkout.

## Maintaining the manifest

Verify that the proposed commit is available on its repository's `main` branch. Test the combination in clean checkouts before updating the pin. Keep local configuration, wallet material, and runtime state outside Git. See the [script guide](scripts/README.md) and [contributor instructions](AGENTS.md).

<details>
<summary>Other languages</summary>

[Simplified Chinese](README.zh-Hans.md) · [Traditional Chinese](README.zh-Hant.md) · [Japanese](README.ja.md) · [Korean](README.ko.md)

</details>

## License

[GNU GPL v3.0 or later with the Classpath exception 2.0](LICENSE)

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
