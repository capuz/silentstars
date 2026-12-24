---
repo: "mxyhi/token_proxy"
name: "token_proxy"
description: "Local AI API gateway for OpenAI / Gemini / Anthropic. Runs on your machine, keeps tokens counted (SQLite), offers priority-based load balancing, optional OpenAI Chat↔Responses format conversion, and one-click setup for Claude Code / Codex."
readmeQualityOk: true
url: "https://github.com/mxyhi/token_proxy"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [62, 30]
topics: ["claude-code", "codex", "openai", "openai-api", "opencode", "rust", "tauri", "typescript", "provider-management", "api-key-managenment"]
stars: 96
forks: 18
openIssues: 4
closedIssues: 17
watchers: 2
contributors: 148
recentReleases: 0
createdAt: "2026-01-09T16:14:54Z"
lastCommitAt: "2026-12-24T10:49:33Z"
lastReleaseAt: "2026-01-11T07:13:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 43
maintainers: ["yetone", "mxyhi", "aabbccgg"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e9927bb0c91c9c0b750cad7dc894fd3ab02c6d5b343ee6b0fb4a829b296080b/mxyhi/token_proxy"
---

# Token Proxy · Magpie 基座正式版

`main` 基于 [yetone/magpie](https://github.com/yetone/magpie)，逐步移植旧版 Token Proxy 的功能。
下载：[Token Proxy 正式版](https://github.com/mxyhi/token_proxy/releases/latest)；源码与反馈：[mxyhi/token_proxy](https://github.com/mxyhi/token_proxy)。

每次推送 `main` 自动测试并构建 macOS、Windows、Linux 安装包，全部成功后发布 GitHub 正式版。
支持应用内自动下载、校验构建证明和重启更新；旧的仅手动更新版本需先运行安装脚本或下载安装一次。当前包未做 Apple 开发者签名/公证；配置保存在 `~/.config/token-proxy-magpie`，不自动导入旧版 Tauri 数据。
内部 Go 模块路径、可执行文件名和协议暂时保留；Unix 安装脚本提供 `token-proxy` 命令，Windows 包内仍为 `magpie.exe`，详见 [迁移说明](https://github.com/mxyhi/token_proxy/blob/HEAD/docs/token-proxy-migration.md)。

以下保留上游功能文档，其中官方安装命令与官网链接属于上游 Magpie。本分支 macOS/Linux 安装 `curl` 和 `jq` 后可运行下面的 Token Proxy 安装命令；Windows 请从上面的 Releases 手动下载。

```sh
curl -fsSL https://raw.githubusercontent.com/mxyhi/token_proxy/main/install.sh | sh
```

---

# magpie

### All your plans, one pool. Any agent.

**Claude Code on your ChatGPT Pro. Codex on your Claude Max. Claude Desktop on your GLM Coding Plan.**<br>
Add every plan you pay for once, and every agent can use all of them.<br>
No plan stays locked to the agent you bought it for, and when one runs out, the next takes over.
