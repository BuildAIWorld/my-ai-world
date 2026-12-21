# Standalone checks

[ci.yml](ci.yml) tests the manifest, directory guides, and checkout behavior on Node.js 24 for pushes and pull requests. Tests use temporary Git repositories. The workflow has read-only access to this repository and no sibling credentials. Run integration checks locally.
