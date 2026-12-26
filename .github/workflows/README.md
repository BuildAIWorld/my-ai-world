# Repository and game checks

[ci.yml](ci.yml) tests the manifest, directory guides, and checkout behavior on Node.js 24 for pushes and pull requests. Tests use temporary Git repositories. The workflow has read-only access to this repository and no sibling credentials. The separate game job runs on the same events.

The local integration command is `npm run check:game`. It requires prepared Assets, Web and World Node checkouts. The standalone job runs the workspace tests independently.

The game job checks out the four pinned public inputs over HTTPS. It installs the locked npm releases, compares direct package versions and digests across consumers, and runs the module suites. Only historical archive consumers request a local package build. No signing, deployment or artifact publication occurs.
