---
repo: "Saturn-Universe/Saturn"
name: "Saturn"
description: "Saturn - Every security framework can be a Mode."
originalDescription: "Saturn - Every security framework can be a Mode."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Saturn-Universe/Saturn"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 15
forks: 6
openIssues: 38
closedIssues: 132
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-01T06:50:32Z"
lastCommitAt: "2026-12-17T10:54:47Z"
lastReleaseAt: "2026-12-01T16:21:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 95
undervaluedScore: 56
maintainers: ["mick0960"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f59e62e04ca569f6e8602ccbfb029a2eaa945009fba5e7b526ed354d2ff9e09/Saturn-Universe/Saturn"
discussionCount: 0
---

Saturn 是面向安全分析和工程开发的本地多智能体运行时。多个 Agent 可以在同一工作区分工协作，在独立容器里运行工具。切换 Mode 就能换一套工具和工作流程。

https://github.com/user-attachments/assets/33dd19a6-4703-4383-af57-bba2f77fc852

## 快速开始

准备好 [Node.js 26 或更高版本](https://nodejs.org/)，在项目目录中运行以下命令。默认模式无需 Docker。

```bash
npm install -g @saturn-universe/cli
saturn
```

首次启动时按提示选择模型，或输入 `/provider` 打开配置向导。接下来可以试试这个任务。

> 这个项目怎么跑起来？请查一下启动脚本和示例配置，给我一份最短的操作步骤。先不要改文件。

用 `/provider` 保存本地模型配置后，Host 会自动重新加载配置。新任务可以使用更新后的配置，运行中的任务和它们后续创建的 Worker 继续使用任务启动时的配置。工作区内的同名配置优先。

### 其他安装方式

```bash
git clone https://github.com/Saturn-Universe/Saturn.git
cd Saturn
pnpm install --frozen-lockfile
pnpm build
pnpm link:cli
saturn --version
```

`pnpm link:cli` 让 `saturn` 指向这份源码的构建产物。请保留仓库目录，更新源码后重新运行 `pnpm build`。如果终端找不到 `saturn`，将安装时提示的目录加入 `PATH`。

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/Saturn-Universe/Saturn/main/install.sh | bash
```

**Windows PowerShell**

```powershell
irm https://raw.githubusercontent.com/Saturn-Universe/Saturn/main/install.ps1 | iex
```

脚本会安装 CLI，并在 Docker 可用时拉取沙箱镜像。

```bash
npm install -g @saturn-universe/cli@dev
```

运行 `npm install -g @saturn-universe/cli@latest` 切回默认通道。
