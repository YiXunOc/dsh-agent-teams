# DSH 0.2.2-rc.5 source compatibility

Local AgentTeams `0.1.32-rc.1`, integrating author upstream/main `d80316b23d37be49a8521108a20855086a128a3d` into dev-portable `dbd2dc5899306c951e270ea9911baf6634b5b000`. Author rc.5 support commit `9d3b138b5e5e9329cb9f11102d04170e8331cb3e` is already an ancestor of that main; no feature branch was separately merged.

Exact read-only Harness source: `9531c1225141caecb23506e772d5460beffccc76`, runtime `0.2.2-rc.5`. Verification uses its existing built libraries; build freshness remains the caller's responsibility. No Host build is run. A temporary local archive may be used only as input to the isolated built-entry verifier; it is not a released or installed Portable artifact.

## Contract and merge scope

- rc.5 uses flat `startActivation` requests, `rootOf`, and the tree manager's `deliverToMember` for host-authored FIFO and steering. The upstream bridge preserves source attribution, receiver, live-caller authorization and cancellation. Selected branch cancellation joins pending startup work and disposes resident descendants while preserving siblings and the captain.
- Local manager `deliverPrompt`, direct delivery and historical symbol queue adapters remain for previously audited source cohorts; `sendMessage` is not substituted for a host-authored queue.
- Local member composition and model/tool restrictions persist through cold restore; composition lookup now uses upstream bounded event search.
- Peer admission remains the upstream `engines.dsh >=0.1.2-alpha.2` and DSH peer `*` policy. Exact source metadata is stored separately from the upstream published-host matrix.

## Evidence

Logs and isolated runtime profiles: `/home/xuxw/.hermes/cache/scratch/agentteams-rc5-sync-20261120-104939`.

Baseline before merge: typecheck exit 0; build exit 0; aggregate verify exit 1 at doctor with duplicate resolved runtime identities (412 DSH identities inspected). This pre-existing dependency-resolution failure must remain visible independently of plugin behavior.

Candidate build and typecheck both exit 0 on the locked npm rc.5 cohort. Final `pnpm verify` exits 1 at the same pre-existing doctor duplicate-runtime check (413 DSH identities inspected). Before that gate, all 377 Node test results pass and the legacy scripts print 703 PASS assertions; those counters are different units, not distinct test-case totals. All post-doctor gates were run separately and exit 0: capabilities (18), tool policies (13), spawn recovery (10), session repair (4), Git install (6), source runner (7), lineage (9), legacy repair (6), and artifact stamp. Additional upstream issue/platform regressions pass 19/19; focused compatibility/release/source-runner tests pass 31/31. Native queue/tree contract checks pass 36/36.

The exact-source verifier exits 1: the clean recorded checkout resolves 342 DSH packages from 412 workspace manifests, and the unmodified compatibility gate accepts the plugin with no exemption. However, all eight primary scenarios fail at Host startup before any model request. Existing `agent/lib/index.js` imports `dsh-llm/brand`, which that source manifest does not export; `dsh-deepseek-auth`, `dsh-cli-account` and other source packages also lack required built entries. This is a source/build-artifact mismatch, not proof of plugin failure or successful source runtime compatibility. Evidence: `source-runtime-final/result.json` and `source-runtime-final/lifecycle.stderr.log`. The Host is not rebuilt or modified.

As an independent control, the official npm `0.2.2-rc.5` built-entry verifier exits 0 on Linux x64 / Node `v24.15.0`, with a 327-package exact DSH cohort and 11/11 passing results: lifecycle, lifecycle cold restore, fallback, fallback cold restore, failure settlement, captain idle wakeup, progressive entry, Web approval, protocol compatibility, stability, and isolated plugin-manager install. Assertions cover the same member identity, model/reasoning route, tool restriction, FIFO ordering, selected-descendant teardown, sibling preservation, retired-resume rejection, and exact installed plugin version. Only the model is a deterministic fixture; real Loader, headless entry, HTTP approval and state persistence execute. Evidence: `npm-runtime/result.json`, `npm-runtime/cohort.json`, and retained payload SHA-256 `f07473afa7fcf33be24fb5ee414944d4c0d49543339584a61a8d1357b069b667`. Documentation was refined after that payload was captured; runtime source and built output are unchanged. This test-only archive and temporary profile are under scratch and are not a release/user installation.

Read-only Portable ZIP inspection confirms `@deepseek-ai/dsh-desktop`, desktop-runtime, CLI, app-boot and subagent embedded manifests all report `0.2.2-rc.5`; the build-info/provenance names exact SHA `9531c1225141caecb23506e772d5460beffccc76` and explicitly says native Windows GUI was not verified. The ZIP has 8,815 entries and was not extracted, repacked or changed.

| Phase | Status | Evidence |
| --- | --- | --- |
| Discovery, backup and semantic merge | completed | exact SHAs above; backup ref below |
| Plugin static and behavior regressions | completed | build/typecheck and focused gates exit 0 |
| Full aggregate | blocked | unchanged doctor duplicate-runtime class, exit 1 |
| Exact source built-entry runtime | blocked | stale/missing Host libraries, 8 startup failures |
| Official npm rc.5 product entry | completed | 11/11, 327-package cohort, exit 0 |
| Windows Portable / browser / real provider | skipped | unavailable platform and unselected live boundaries |
| Release, push and user install | skipped | outside task scope |

## Limits

Linux source-runtime validation cannot establish Windows/Electron startup, Portable plugin installation, real-provider behavior, browser interaction, native terminal execution or live user-data migration. The existing Windows archive under Harness `.artifacts/portable/0.2.2-rc.5-9531c12251-JPdEaL91/artifacts` is read-only and is not replaced. No installed profile, other repository or skill file is changed.

## Rollback

Pre-sync branch `backup/pre-upstream-main-20261120-104951/dev-portable` points to `dbd2dc5899306c951e270ea9911baf6634b5b000`. Use a separate worktree at that ref to inspect the previous source without discarding current work. Dependency state is reproducible from that ref's manifests and lockfile; no user data is migrated.
