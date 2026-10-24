# DSH AgentTeams 0.1.27-rc.1 local candidate (BLOCKED)

Local-only semantic merge of upstream AgentTeams 0.1.26 and dev-portable, including the member-dispatch rollback fix from `f43d8f86ac3db055747be164d06e06a7e4a5604f`. Exact Harness source target: `0.2.1-rc.3` at `4d11df254394c58697b1402598a7f3a7f38d8983`. No fork push, Portable packaging, or installed Profile changes.

## Verified locally

- Locked offline dependencies for the plugin (development baseline remains RC2); `pnpm typecheck`, `pnpm build`, `pnpm verify:harness-contract`, `pnpm verify:compatibility`, `pnpm verify:member-spawn-recovery`, and full `pnpm verify` succeeded. Scope Git author identity was set only for the test process.
- The exact RC3 Harness source was compiled locally using `pnpm build:lib:host` and `pnpm build:lib:client` without modifying tracked source. The built SubagentRuntime exposes `startActivation` and `drainChildren` but not `startContinuable`; `appendPluginRecord` exists. The plugin adapters strip retired start fields and install durable child-owned composition before the first request. The source-built Host's compatibility evaluator admits the 21 exact RC3 DSH peers without exemption. These checks alone do not prove Profile activation.
- `dsh-agent-teams-rc3-lifecycle4/result.json` in the workspace confirms source-built CLI lifecycle and cold restore passed, including actual restricted member requests. In `dsh-agent-teams-rc3-full-lab/result.json`, lifecycle, lifecycle cold restore, and failure passed.

## BLOCKED: full RC3 runtime verification returned exit 1

`/home/xuxw/workspace/dsh-agent-teams-rc3-full-lab/result.json` and the corresponding `<scenario>.stderr.log` / `<scenario>/trace.jsonl` show:

| Scenario | Observed gate |
| --- | --- |
| fallback | timed out; the member remained on `fixture-failing`, persisted `fixture-fallback` as active but four task attempts failed, and the captain repeatedly called `agent_teams_status` without terminal completion. This is not a passing fallback. |
| captain-idle-wakeup | first request did not activate the team; driver errored `Captain did not wake after yielding`. |
| progressive-entry | test expected 14 AgentTeams tools, got zero after the fixture disabled `headless-startup`; no member request. |
| web-approval | team file was absent (`ENOENT`), no member request. |
| protocol-compatibility | `tools.restrict` rejected 13 unknown `agent_teams_*` names; the team row was PENDING. |
| stability | fixture PENDING for `subagents`; no stability trace/markers. |

**Shared cause for five scenarios:** their fixture overlays disable `headless-startup`, but RC3 `sandbox-policy` injects `headlessStartup`; this makes `sandboxPolicy`/`fs`/`workingDirectory`/`subagents` and then AgentTeams PENDING. Cold restore initially had the same false-negative mechanism and passed only after retaining `headless-startup` and linking source-built dependencies in the disposable profile. This does not explain the separate fallback failure. The other five scenarios still need revised, faithful fixtures and rerun; fallback requires protocol investigation, not a peer-range change. Until all are green, the TGZ is a **blocked candidate**, not a usable RC3 or Windows package.

Remaining gates: full RC3 source-runner, Windows Portable copied-Profile install/Loader ACTIVE state, actual Host and browser paths, member dispatch and cold resume there. No Windows acceptance or active Profile installation was performed.
