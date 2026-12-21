# My AI World development scripts

[My AI World](../README.md) · [Contributor instructions](../AGENTS.md) · [Pinned revisions](../repositories.json)

## Inspect or populate checkouts

[checkout.mjs](checkout.mjs) locates the common parent two levels above the script. By default it reports each sibling's path, branch, revision, and working tree status. It accepts only names from the manifest and selects all entries if no names are supplied.

Only `--clone` creates missing checkouts over SSH. Existing paths stay untouched. Symlinks, directories without Git metadata, mismatched revisions, and uncommitted changes fail validation. Verify that new pins are available on main before updating the manifest.

## Directory guides

[check-directories.mjs](check-directories.mjs) reads tracked and unignored files in this repository. Add `--siblings` to include checked-out siblings listed in the manifest. Each top-level project directory and every documentation directory in docs needs a README.md. The check exempts each repository's root `.github/` tree. Use `.github/AUTOMATION.md` for optional automation notes. The workspace check rejects a README directly inside its own `.github/` because GitHub would display it instead of the project overview. Older sibling revisions remain readable. For smaller nested directories, the nearest guide may provide one entry per path, relative to that guide.

```md
- `helpers/` Pure formatting helpers with no network access.
```

## Tests and game commands

`npm test` runs isolated tests. `npm run check` also validates actual sibling directories and pins. Local edits fail this strict check.

[run.mjs](run.mjs) forwards `npm run dev` and `npm start` to the existing game project in the parent directory. That project manages its own dependencies and environment.
