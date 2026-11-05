import assert from 'node:assert/strict'
import { test } from 'node:test'
import { startMember, drainMemberChildren, guardSubagentCreation, guardSubagentDelivery, installContinuableMemberSetup, queueMemberPrompt, steerMemberPrompt } from '../lib/harness-compat.js'

const signal = new AbortController().signal
const parent = { id: 'captain', session: { header: { version: 4 } } }
const prompt = [{ type: 'text', text: 'work' }]
function scope(runtime) {
  const effects = []
  return { subagents: runtime, effect(fn) { effects.push(fn()) }, dispose() { for (const fn of effects.reverse()) fn() } }
}

test('alpha.3 flat managed activation preserves options and guards descendant creation', async () => {
  let received
  const runtime = { manager: { async deliverPrompt() {} }, async startActivation(spec) { assert.equal(this, runtime); received = spec; return { childId: 'worker', result: Promise.resolve({ stopReason: 'completed' }) } } }
  const ctx = scope(runtime)
  guardSubagentCreation(ctx, agent => { if (agent.id === 'worker') throw Error('member cannot delegate') })
  const spec = { provider: 'spawn', label: 'worker', signal, request: { parent, prompt, persona: 'private', toolFilter: { deny: ['captain'] }, agentOptions: { provider: 'lab', model: 'test' } } }
  assert.equal((await startMember(runtime, spec)).childId, 'worker')
  assert.equal(received.parent, parent)
  assert.deepEqual(received.prompt, prompt)
  assert.deepEqual(received.agentOptions, spec.request.agentOptions)
  assert.equal(received.delivery, 'parent')
  for (const key of ['request', 'persona', 'toolFilter']) assert.equal(Object.hasOwn(received, key), false)
  await assert.rejects(runtime.startActivation({ ...received, parent: { id: 'worker' } }), /cannot delegate/)
  ctx.dispose()
  await runtime.startActivation({ ...received, parent: { id: 'worker' } })
})

test('alpha.3 delivers host-attributed queue and steer; retired child blocked before acceptance', async () => {
  const calls = []
  const runtime = { manager: { async deliverPrompt(id, body, options) { assert.equal(this, runtime.manager); calls.push({ id, body, options }); return 'receipt' } }, async startActivation() {} }
  const ctx = scope(runtime)
  installContinuableMemberSetup({ ...ctx, agents: { list: () => [] }, on: () => () => {} }, () => () => {})
  guardSubagentDelivery(ctx, async (_sender, id) => id === 'retired')
  assert.equal(await queueMemberPrompt(runtime, parent, 'worker', prompt, signal), 'receipt')
  assert.equal(await steerMemberPrompt(runtime, parent, 'worker', prompt, signal), 'receipt')
  assert.deepEqual(calls.map(call => call.options.delivery), ['queue', 'steer'])
  assert.ok(calls.every(call => call.id === 'worker' && call.options.source.kind === 'agent-teams' && call.options.signal === signal))
  for (const method of [() => queueMemberPrompt(runtime, parent, 'retired', prompt, signal), () => steerMemberPrompt(runtime, parent, 'retired', prompt, signal), () => runtime.manager.deliverPrompt('retired', prompt, { delivery: 'queue', source: { kind: 'user' }, signal })]) {
    await assert.rejects(method(), { code: 'NOT_RESUMABLE' })
  }
  assert.equal(calls.length, 2)
  ctx.dispose()
  assert.equal(await runtime.manager.deliverPrompt('retired', prompt, { delivery: 'queue', source: { kind: 'user' }, signal }), 'receipt')
})

test('alpha.3 stop closes only selected activation subtree and waits for teardown', async () => {
  const closed = []
  const resident = new Map([
    ['member', { root: parent, ancestors: ['captain'], childId: 'member' }],
    ['grandchild', { root: parent, ancestors: ['captain', 'member'], childId: 'grandchild' }],
    ['sibling', { root: parent, ancestors: ['captain'], childId: 'sibling' }],
  ])
  const runtime = { manager: { resident, async dispose(item) { closed.push(item.childId); resident.delete(item.childId) } } }
  await drainMemberChildren(runtime, parent, ['member'])
  assert.deepEqual(closed, ['grandchild', 'member'])
  assert.deepEqual([...resident.keys()], ['sibling'])
  await assert.rejects(drainMemberChildren({}, parent, ['member']), /missing targeted child drain/)
})
