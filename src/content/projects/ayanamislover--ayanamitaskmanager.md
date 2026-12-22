---
repo: "ayanamislover/AyanamiTaskManager"
name: "AyanamiTaskManager"
description: "Local-first task and context manager for multi-agent AI development workflows."
originalDescription: "Local-first task and context manager for multi-agent AI development workflows."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ayanamislover/AyanamiTaskManager"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [53, 45]
topics: ["ai-agents", "developer-tools", "electron", "local-first", "mcp", "multi-agent", "sqlite", "task-management", "typescript"]
stars: 80
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-08T06:31:49Z"
lastCommitAt: "2026-12-22T10:39:03Z"
lastReleaseAt: "2026-10-23T02:39:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 30
maintainers: ["ayanamislover"]
openGraphImageUrl: "https://opengraph.githubassets.com/29c304aaf3e049680a1bf3d62392368b0008a2aa48351173833616e83a9ad602/ayanamislover/AyanamiTaskManager"
---

·
    ·
    ·
    ·
    ·

---

Agent 写代码不难，难的是**换一次 Session 就忘了项目做到哪了**。上下文被压缩、进程重启、换一个 Agent 接手，项目历史只留在聊天记录里。每次开工都得重新翻一遍，翻完还未必翻对。

ATM 把计划、任务、进度、阻塞、长期记录、证据和交接放进本机的一个数据库。Agent 开工时读一份 brief，就能接着上一个 Session 做下去。它不存整段对话，只留下会影响项目推进的事实。桌面界面、MCP、CLI 和本地 HTTP 读写的是同一个库：你在界面上看到的，就是 Agent 读到的。

> **Note**
>
> 桌面界面支持简体中文和英文，默认跟随 Windows 显示语言，随时可以在「设置 → 维护与 Windows → 界面语言」里切换。给 Agent 看的内容（工具说明、brief、错误提示）保持中文，Agent 用什么语言都能读；`docs/` 下的文档也是中文。

## 三步用起来

1. 从 [Latest Release](https://github.com/ayanamislover/AyanamiTaskManager/releases/latest) 下载 `atm-setup.exe` 并运行。支持 Windows 10/11 x64；界面用系统自带的 WebView2 渲染，一般已经预装。不想安装就用 `AyanamiTaskManager-*-win-x64-portable.zip`。
2. 打开 ATM，进入「设置 → Agent 接入」，给要用的客户端点「安装」：Codex、Claude Desktop、Claude Code、Kimi Code。ATM 只合并自己的条目，写入前先备份原配置。装完重启客户端。
3. 对 Agent 说一句：

   > 执行项目前先访问 ATM 工具，并阅读 `%LOCALAPPDATA%\AyanamiTaskManager\ATM_AGENT_GUIDE.md`；受管开发任务的计划、进度、证据和交接均通过 ATM 管理。

之后 Agent 会自己开项目、拆任务、写进度、交接。项目还没登记时自动创建，只有名字、代码或目录拿不准时才问你。

## Agent 怎么用它

一次 Session 的最短路径：

1. `atm_begin` 开工，直接用返回的 brief。
2. 挑一个 READY 的任务，`atm_task_patch(operation: "start")` 领取。
3. 状态真的变了才写 progress；决策、事实、风险和证据写 record。
4. 验证完 `complete`（可以带上证据），收工 `atm_end`。
