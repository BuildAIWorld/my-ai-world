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
