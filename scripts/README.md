# My AI World development scripts

[My AI World](../README.md) · [Contributor instructions](../AGENTS.md) · [Pinned revisions](../repositories.json)

## Inspect or populate checkouts

[checkout.mjs](checkout.mjs) locates the common parent two levels above the script. By default it reports each sibling's path, branch, revision, and working tree status. It accepts only names from the manifest and selects all entries if no names are supplied.

`--clone` creates missing checkouts over SSH. The explicit `npm run checkout:game` uses HTTPS for assets, blockchain, world-node and web. Existing paths stay untouched. Symlinks, directories without Git metadata, mismatched revisions, and uncommitted changes fail validation. Verify that new pins are available on main before updating the manifest.

## Directory guides

[check-directories.mjs](check-directories.mjs) reads tracked and unignored files in this repository. Add `--siblings` to include checked-out siblings listed in the manifest. Each top-level project directory and every documentation directory in docs needs a README.md. The check exempts each repository's root `.github/` tree. Use `.github/AUTOMATION.md` for optional automation notes. The workspace check rejects a README directly inside its own `.github/` because GitHub would display it instead of the project overview. Older sibling revisions remain readable. For smaller nested directories, the nearest guide may provide one entry per path, relative to that guide.

```md
- `helpers/` Pure formatting helpers with no network access.
```

## Tests and game commands

`npm test` runs isolated tests. `npm run check` also validates actual sibling directories and pins. Local edits fail this strict check.

## Local game setup

Use Node 24. Put assets, world-node and web next to this checkout. The game pins in [game.json](../game.json) identify the local inputs independently of the published repository manifest. Use a trusted external artifact directory. Do not commit the archives.

1. Use the [rebuild command](#rebuild-the-private-packages) to normalize archive permissions. Check that its archive and the prepared Vara archive match the SHA-256 values in game.json. Copy both into world-node and web. Each consumer uses a locked file dependency.
2. Run `npm ci` in each consumer. From this repository run `npm run check:game` to check directory guides, package hashes and all three builds and test suites. This does not start a network.
3. Set VARA_PACKAGE to the absolute path of the prepared Vara build in the environment or a local .env. Use the runtime from the same pinned blockchain revision with node/runtime.mjs and node/gear.mjs intact. The build directory must have its own dependencies and compiled SDK. Keep it outside any public directory. The runtime can start a local development node and stores data under that package. Never clean this directory as part of an upgrade.
4. [run.mjs](run.mjs) validates the runtime files and delegates network startup to Vara. Use `npm run dev` for Vite and the API or `npm start` to serve web/dist through the API. OFFICIAL_RESOURCES selects a separate approved data directory. See [.env.example](../.env.example).

The consumer workflows rebuild their inputs from fixed public revisions. The combined job runs `npm run checkout:game`, then `npm run setup:game -- "$RUNNER_TEMP/game"` and `npm run check:game`. Setup installs the pinned dependencies in the three game modules. Use it on fresh checkouts. Only update the published pins after the repositories are available.

## Rebuild the private packages

Use Node 24.18.0 and npm 11.16.0. With assets and blockchain checked out alongside this repository, run `node scripts/prepare.mjs /absolute/fresh/output`. The command archives the two commits in game.json from local Git objects. It uses the SDK build lock in scripts/vara-lock.json and leaves the source checkouts untouched. The output path must be new. The two archives are ready for local installation only after both digests pass. The command also prints the path to use for VARA_PACKAGE. Preserve that directory if you start a development node there.

## Local client integration

Use `npm run build:client` in the hub after installing dependencies in packages, assets, blockchain and web. This builds Protocol, Game Core, Assets and Vara, installs the three local distributions over the pinned Web installation without changing the lockfile, compares the installed dist files and runs the Web checks. To target an isolated deployment, pass `-- /absolute/path/to/vara` for the trusted copy containing the generated manifest, SDK source and build tools. This runs the package build script there. No deployment is performed. Repeat after deploying or reinstalling dependencies. The pinned release workflow uses separate inputs.

## Disposable game preview

Run `npm run preview:client` from the hub with the same installed dependencies, a built world-node workspace and the five [reviewed local build artifacts](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/README.md). The preview checks the existing contract files, uses local ports 9944 and 3001, and refuses to reuse a node. It deploys a fresh unchartered development world in an isolated SDK copy, builds the local client, stages five official example groups, then serves the [game](http://127.0.0.1:3001/) with in-memory sessions. Startup takes several minutes. No workshop grant or voting bond is implicit. Use only public local development accounts. Stop with Ctrl+C. The test chain, session store and staging directory are disposable. Web's compiled files and installed local distributions remain until rebuilt. The default manifest, saved node and release archives are untouched.

## Standalone game

Use the matching deployment and ABI 28 game distribution. Keep the current DEV chain running at `ws://127.0.0.1:9944` with its matching deployment manifest in the sibling Vara workspace. Leave port 4177 free and run `npm run preview:direct` from this repository. The script runs `foundation:browser`, verifies the current world through a finalized SDK snapshot, then builds the static client using the sibling packages, assets and blockchain distributions. It installs local packages into web/node_modules without saving them to the lockfile. A failed check stops startup. This command does not deploy programs, submit transactions or start World Node.

Open [the map](http://127.0.0.1:4177/#/vara). The server serves web/.local/foundation including five public JSON catalogs and their digest-named files. Use development wallets only. Signed actions persist on the shared chain. Ctrl+C closes the preview and leaves the node running. The temporary-world options `MAW_DIRECT_ALT` and `MAW_DIRECT_DEMO` are rejected. New seven-program games have no Council. For an existing ten-program world, run `npm run build:council` and `npm run preview:council` in the Council checkout and open [Project Council](http://127.0.0.1:4178/#/project).

`npm run build:direct -- /absolute/path/to/manifest.json` builds web/.local/testnet for an existing verified Vara testnet deployment. See [Vara deployment data](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/README.md#static-game). The command checks a finalized snapshot before building and never deploys contracts. Publish only after a successful run to an independent HTTPS origin with JSON served as application/json. Route fragments work under a project subdirectory. Keep this separate from the shared public map preview.
