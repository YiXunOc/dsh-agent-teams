> 作者已发布版本的历史安装指南；不适用于本地候选。

## 安装与版本选择

本 checkout 是未发布本地候选 **AgentTeams `0.1.33-rc.1`**，合并[作者版本](../release-notes/v0.1.32.md)并保留 dev-portable 定制。以下安装指南适用于作者已发布的 `0.1.32`，不适用于本候选；请勿把本地版本作为 npm 安装参数，本次不改动用户 Profile。

**推荐组合为 DeepSeek Harness `0.2.2-rc.5` 和 AgentTeams `0.1.32`。**

| 使用场景 | DeepSeek Harness | AgentTeams 插件 |
| --- | --- | --- |
| **推荐版本** | **`0.2.2-rc.5`** | **`0.1.32`** |
| 其他已测 RC | `0.2.2-rc.2`、`0.2.2-rc.1`、`0.2.1-rc.3`、`0.2.1-rc.2` | `0.1.32` |
| 上一推荐 RC | `0.2.1-rc.1`, `0.2.0-rc.2`, `0.1.7-rc.2` | `0.1.32` |
| 保留旧 RC | `0.1.5-rc.1`, `0.1.5-rc.2`, `0.1.5-rc.3` | `0.1.32` |
| 保留旧 RC | `0.1.2-rc.1` | `0.1.32` |
| 开发者测试 Alpha | `0.2.3-alpha.3`、`0.1.2-alpha.5` | `0.1.32` |
| 保留旧 Alpha | `0.1.2-alpha.2` | `0.1.32` |
| 其他可安装宿主 | `0.1.2-alpha.2` 及以上 | `0.1.32` |

需要已发布安装方式时，参阅[作者发行说明](../release-notes/v0.1.31.md)及[维护指南](../docs/maintenance-workflow.md)。桌面端内嵌 Harness 与全局 CLI 独立管理；执行已授权的插件更新后，停止并重启目标 profile 的宿主，再刷新浏览器。

继承的[兼容矩阵](../compatibility.json)记录作者验收过的宿主。开放下限 `engines.dsh` 和 DSH peer `*` 是安装准入条件，不代表当前合并候选在所有历史版本上均已实测。旧源码 SHA 仍作为历史证据保留。

### 桌面端

在应用侧栏打开「插件 → 添加插件」，可以直接通过 GitHub 地址安装。在插件输入框中粘贴下面的仓库地址，无需追加版本号、tag 或 commit：

```text
https://github.com/NanmiCoder/dsh-agent-teams
```

此方式从默认分支安装，刚发布后即可使用。也支持下面的等价简写：

```text
github:NanmiCoder/dsh-agent-teams
```

从 npm 安装时输入带版本号的包名 `@nanmicoder/dsh-agent-teams@0.1.32`。桌面端的 pnpm 11 默认不自动安装发布未满 24 小时的版本：新版发布后的 24 小时内，不带版本号或使用 `@latest` 都会装到上一个版本，即使预览显示的是新版；如果上一个版本与你的宿主不兼容，安装会失败。写明版本号可以立即安装该版本；更换镜像源不会消除这项规则。GitHub 方式需要能够访问 GitHub，默认分支代码可能先于 npm 发布。

已通过 npm 安装的用户，在「插件」页检查更新，选择 **0.1.32** 并确认更新即可。桌面端会请求所选的精确插件版本。

安装完成后点击「立即启用」；宿主提示需要重启时，重启桌面应用。无需关闭兼容检查或全局发布等待期规则。

桌面端提示可升级到 `0.2.2-rc.5` 时，直接在应用内升级即可。普通渠道的 AgentTeams `0.1.32` 支持该宿主。桌面端自带独立的 Harness 内核，需要从终端管理桌面 profile 时使用桌面端自带的 CLI。

### CLI / Web：1. 安装 DeepSeek Harness

```sh
npm install --global @deepseek-ai/dsh
dsh --version
```

此命令安装宿主的 npm `latest`。若要精确安装推荐宿主，运行 `npm install --global @deepseek-ai/dsh@0.2.2-rc.5`。升级后用 `dsh --version` 对照兼容清单。测试 Alpha 时，请选用精确版本，并按[维护指南](../docs/maintenance-workflow.md)锁定整组宿主依赖。

### CLI / Web：2. 安装 AgentTeams 插件

从 npm 安装或升级插件时写明版本号（当前正式版为 `0.1.32`）：

```sh
dsh plugin --profile web add --save-exact @nanmicoder/dsh-agent-teams@0.1.32
```

CLI 管理的安装可将 `web` 换成实际使用的 CLI profile。**安装后，停止并重新启动该 profile 的 Harness 进程，再刷新浏览器。** 安装插件不会自动升级宿主；Harness 的 `latest` 与插件的 `latest` 是两个独立渠道。

也可以从 GitHub 默认分支安装或更新，无需追加 tag 或 commit：

```sh
dsh plugin --profile web add github:NanmiCoder/dsh-agent-teams
```

更新时把命令里的版本号换成新版本再运行，然后重启对应 profile；已有安装只重复裸包名时，包管理器可能保留旧的精确版本。不带版本号或使用 `@latest` 时，新版发布后的 24 小时内会装到上一个版本。镜像源尚未同步新发布时，可在 npm 命令后追加 `--registry=https://registry.npmjs.org`。GitHub 默认分支的代码可能先于 npm `latest` 发布；默认分支包含已验证的 `lib/` 构建产物。仓库随代码分发服务端、客户端和类型产物，安装时不需要执行 `prepare` 或批准构建脚本。源码维护者每次修改源码后，都需运行 `pnpm build` 并更新已提交的产物。已经发布的 npm 产物保持不变。

手动克隆源码的用户，拉取代码后需重新运行 `pnpm install --frozen-lockfile` 和 `pnpm build`，再重启对应的 Harness；只更新 Git 不会更新本地构建产物。详见[维护指南](../docs/maintenance-workflow.md)。

> 低于 `0.1.2-alpha.2` 的旧 `0.1.0-*` / `0.1.1-*` 宿主，请先保留已工作的组合，参考[旧版本与诊断指引](../docs/maintenance-workflow.md)。

完整[兼容清单](../compatibility.json)、[源码安装与 Alpha 验证](../docs/maintenance-workflow.md)、[已验证范围与平台限制](../docs/maintenance-2026-09-06/release/README.md)。

接着直接用自然语言拉团队：

> 使用 AgentTeams 审查 v0.5.3 之后的提交，分别从性能、安全和产品角度分工，最后输出一份汇总报告。

队长会话从第一轮起保留精简的固定核心协议和原有 14 个业务工具，直接调用，无需额外的加载工具或激活调用。已配置模板的精简目录固定保留。创建、批准、继续或结束团队都不会改写系统提示词和工具 schema，会话压缩或代码模式丢弃工具结果也不会丢失核心规则。成员保留四个团队工具、固定成员说明及普通编程/研究工具。Web 批准后会通知并唤醒队长，后续成员报告会再次唤醒它，无需忙轮询。详见[固定协议与 benchmark 标准](../docs/progressive-loading.md)。
