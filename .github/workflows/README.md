# Repository and game checks

[ci.yml](ci.yml) tests the manifest, directory guides, and checkout behavior on Node.js 24 for pushes and pull requests. Tests use temporary Git repositories. The workflow has read-only access to this repository and no sibling credentials. The separate game job runs on the same events.

The local integration command is `npm run check:game`. It requires three prepared checkouts and two locally built packages. The standalone job does not receive them.

The game job checks out the four pinned public inputs over HTTPS. It builds local packages in the runner temporary directory, checks their digests and runs the module suites. No signing, deployment or artifact publication occurs.
