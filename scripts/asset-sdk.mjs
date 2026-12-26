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

// Only the pinned historical pair can opt into archive preparation.
export function usesLegacyArchives(pkg, files) {
  const names = ['assets', 'vara']
  const local = names.filter((name) => pkg.dependencies['@myaiworld/' + name]?.startsWith('file:'))
  if (!local.length) return false
  if (local.length !== names.length || !names.every((name) => {
    const file = pkg.dependencies['@myaiworld/' + name].slice(5)
    return file.startsWith('myaiworld-' + name + '-') && Object.hasOwn(files, file)
  })) throw Error('Unexpected local SDK dependencies')
  return true
}

export function checkConsumer(pkg, lock, expected) {
  const entries = {}
  for (const name of ['assets', 'vara', 'game-core', 'protocol']) {
    checkRegistrySDK(pkg, lock, name)
    const entry = lock.packages['node_modules/@myaiworld/' + name]
    if (expected && (expected[name]?.version !== entry.version ||
      expected[name].integrity !== entry.integrity))
      throw Error('Mismatched consumer SDK for ' + name)
    entries[name] = entry
  }
  return entries
}
