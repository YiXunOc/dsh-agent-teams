import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { declaredHostVersions, validatePackageCompatibility, policy } from './compatibility.mjs'

test('exact Alpha2 source candidate enters peer admission but not released host matrix', () => {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const target = policy.sourceCandidates.find(entry => entry.version === '0.2.2-alpha.2')
  assert.equal(target?.commit, '96f8c83f1ccbe74ef3bb7a83098ac3389e3b67f2')
  assert.ok(declaredHostVersions().includes(target.version))
  assert.ok(!validatePackageCompatibility(manifest).includes(target.version))
  for (const [name, range] of Object.entries(manifest.peerDependencies)) {
    if (name.startsWith('@deepseek-ai/dsh-')) assert.ok(range.split('||').map(value => value.trim()).includes(target.version), name)
  }
})
