# DSH 0.2.2-alpha.2 source candidate

Plugin: `@nanmicoder/dsh-agent-teams@0.1.27-rc.2`, based on the `dev-portable` behavior fixes at `c44aeef65905f8f45ecb8f98f07928a0b458137e`. Exact Host source: `96f8c83f1ccbe74ef3bb7a83098ac3389e3b67f2`; runtime: `0.2.2-alpha.2`. This entry is a source candidate, not a published-host support claim.

The isolated plugin baseline passed frozen install, typecheck, build and full `pnpm verify` using its existing RC2 development dependencies. After adding only the exact Alpha2 peer/source candidate in an isolated worktree, the real Host compatibility evaluator admitted the packed plugin without exemptions. The source-runner passed 10/10 scenarios: lifecycle and cold restore; fallback and cold restore; failure; captain idle wake; progressive entry; Web approval; protocol compatibility; and stability. It used deterministic local models, actual Host/Client services, persisted team state and real member requests. Evidence: `/home/xuxw/.hermes/cache/scratch/agent-teams-alpha2-full-probe/result.json` and scenario logs. Repeat this verification against the final archive.

## Limits

The test uses a prebuilt local Host workspace, not an installed Windows Portable. Two legacy `tool-subagent` entries failed to import because the development workspace lacked an `@deepseek-ai/dsh-scope` link; Team scenarios still completed, but this Host closure warning remains an independent validation caveat. Native Windows GUI/Host, installed Profile/Loader, browser UI, external writes, actual provider calls and existing user-data migration are unverified. Do not promote this source candidate to `supportedHosts` or publish as a fully Windows-compatible release on this evidence alone.
