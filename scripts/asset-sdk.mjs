// Verify the public package identity before npm ci checks the downloaded bytes.
export function checkRegistrySDK(pkg, lock, name) {
  const id = '@myaiworld/' + name
  const version = pkg.dependencies?.[id]
  const entry = lock.packages?.['node_modules/' + id]
  if (
    !/^\d+\.\d+\.\d+$/.test(version) ||
    entry?.version !== version ||
    entry.resolved !== 'https://registry.npmjs.org/' + id + '/-/' + name + '-' + version + '.tgz' ||
    !/^sha512-[A-Za-z0-9+/]{86}==$/.test(entry.integrity)
  ) throw Error('Expected a pinned registry SDK for ' + id)
}
