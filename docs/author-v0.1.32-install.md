> Archived author installation instructions for the published release; not instructions for the local candidate.

## Install and choose versions

This checkout is the unpublished local candidate **AgentTeams `0.1.33-rc.1`**. It integrates the [author release](../release-notes/v0.1.32.md) while retaining dev-portable changes. The installation instructions below describe the author’s published `0.1.32`, not this candidate. Do not use the candidate version as an npm install spec; no user Profile is changed here.

**Recommended pair: DeepSeek Harness `0.2.2-rc.5` + AgentTeams `0.1.32`.**

| Use case | DeepSeek Harness | AgentTeams plugin |
| --- | --- | --- |
| **Recommended** | **`0.2.2-rc.5`** | **`0.1.32`** |
| Other tested RCs | `0.2.2-rc.2`, `0.2.2-rc.1`, `0.2.1-rc.3`, `0.2.1-rc.2` | `0.1.32` |
| Previous recommended RC | `0.2.1-rc.1`, `0.2.0-rc.2`, `0.1.7-rc.2` | `0.1.32` |
| Legacy RC | `0.1.5-rc.1`, `0.1.5-rc.2`, `0.1.5-rc.3` | `0.1.32` |
| Retaining an older RC | `0.1.2-rc.1` | `0.1.32` |
| Developer Alpha testing | `0.2.3-alpha.3`, `0.1.2-alpha.5` | `0.1.32` |
| Retaining an older Alpha | `0.1.2-alpha.2` | `0.1.32` |
| Other installable hosts | At or above `0.1.2-alpha.2` | `0.1.32` |

For published installation, follow the [author release notes](../release-notes/v0.1.31.md) and [maintenance guide](../docs/maintenance-workflow.md). Desktop manages its embedded Harness independently of the global CLI. Stop and restart the intended host profile after an authorized plugin update; then refresh the browser.

The inherited [compatibility matrix](../compatibility.json) records upstream tested hosts. Its open minimum `engines.dsh` and DSH peer `*` policy permit installation but do not prove this merged candidate on every listed host. Older source pins remain historical evidence.

### Desktop app

In the app sidebar, open **Plugins → Add plugin**. You can install directly from GitHub by pasting this repository URL into the plugin input, without a version, tag, or commit suffix:

```text
https://github.com/NanmiCoder/dsh-agent-teams
```

This installs from the default branch and is available immediately after release. The equivalent shorthand is also supported:

```text
github:NanmiCoder/dsh-agent-teams
```

For npm installation, enter the versioned spec `@nanmicoder/dsh-agent-teams@0.1.32`. Desktop's pnpm 11 defaults to a 24-hour minimum release age: for 24 hours after a release, a bare package name or `@latest` installs the previous version even when the preview shows the newest one, and the installation fails if that version is incompatible with your host. An exact version installs immediately. Changing registry mirrors does not remove this policy. GitHub access is required for the Git route; it may contain newer code than npm.

For an existing npm installation, open **Plugins**, check for updates, then select **0.1.32** and confirm **Update**. The desktop updater requests the selected exact plugin version.

Install it, then choose **Enable now**. If the host asks for a restart, restart the desktop app. Do not disable compatibility checks or the global release-age policy to install the plugin.

Use the desktop app's built-in updater when it offers `0.2.2-rc.5`. AgentTeams `0.1.32` supports that host through the ordinary plugin channel. Desktop manages its bundled Harness independently of the global CLI. Use the CLI shipped with Desktop when managing its profile from a terminal.

### CLI / Web: 1. Install DeepSeek Harness

```sh
npm install --global @deepseek-ai/dsh
dsh --version
```

The command selects the host's npm `latest`. To install the recommended host explicitly, run `npm install --global @deepseek-ai/dsh@0.2.2-rc.5`. Check `dsh --version` against the support matrix after upgrading. For Alpha testing, select an exact version and lock the host dependencies using the [maintenance guide](../docs/maintenance-workflow.md).

### CLI / Web: 2. Install the AgentTeams plugin

Install or upgrade from npm with an exact version (currently `0.1.32`):

```sh
dsh plugin --profile web add --save-exact @nanmicoder/dsh-agent-teams@0.1.32
```

For a CLI-managed installation, replace `web` with your active CLI profile. **Stop and restart that profile's Harness process, then refresh the browser.** Installing the plugin does not upgrade Harness; the host and plugin have independent `latest` channels.

Alternatively, install or update from the latest GitHub default branch without a tag or commit suffix:

```sh
dsh plugin --profile web add github:NanmiCoder/dsh-agent-teams
```

To update, run the command again with the new version, then restart the profile; a bare package name can retain an already installed exact version. For 24 hours after a release, a bare package name or `@latest` installs the previous version. If a registry mirror has not synced the release, append `--registry=https://registry.npmjs.org` to the npm command. GitHub default-branch code may be newer than npm `latest`. The default branch includes the verified server, client, and type build outputs in `lib/`. The repository distributes these outputs so installation does not need a `prepare` hook or build-script approval. Source maintainers must run `pnpm build` and update the committed outputs whenever the source changes. Existing npm releases remain immutable.

For a manually cloned checkout, run `pnpm install --frozen-lockfile` and `pnpm build` after pulling, then restart the corresponding Harness process. Updating Git alone does not update local build output. See the [maintenance guide](../docs/maintenance-workflow.md).

> For `0.1.0-*` / `0.1.1-*` hosts older than `0.1.2-alpha.2`, keep a working pair and follow the [older-version and diagnostic guide](../docs/maintenance-workflow.md).

See the full [compatibility matrix](../compatibility.json), [source installation and Alpha testing guide](../docs/maintenance-workflow.md), and [verification coverage and platform limits](../docs/maintenance-2026-09-06/release/README.md).

Then ask for a team directly:

> Use AgentTeams to review the commits after v0.5.3 from performance, security, and product perspectives. Return one consolidated report.
