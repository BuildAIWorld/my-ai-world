# My AI World · Workspace

[简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

Keep this repository next to the modules listed in [repositories.json](repositories.json). Each repository has its own Git history, branch, index and dependencies. No parent Git repository is required for version checks. See [scripts](scripts/README.md), [CI](.github/workflows/README.md), [local documentation rules](AGENTS.md) and [license](LICENSE).

Use Node.js 24 in this repository. No cross-repository access is required for npm test.

```sh
npm ci
npm test
npm run status
npm run checkout -- experiments
npm run check
```

Status inspects siblings without modifying them. Explicit checkout uses GitHub SSH access to populate missing siblings only. Omit names to select all five. A missing, dirty or mismatched checkout fails validation. A pinned commit behind main is checked out detached in a new clone. Create a branch there before making changes.

[Docs](https://github.com/BuildAIWorld/docs), [blockchain](https://github.com/BuildAIWorld/blockchain), [packages](https://github.com/BuildAIWorld/packages), [council](https://github.com/BuildAIWorld/council) and [experiments](https://github.com/BuildAIWorld/experiments) are independent. Only packages is public. The game components web, assets and world-node still run in the original parent project. With that project installed, npm run dev and npm start delegate to it. This repository does not distribute the game, run a chain or store credentials.
