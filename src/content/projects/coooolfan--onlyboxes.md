---
repo: "Coooolfan/onlyboxes"
name: "onlyboxes"
description: "Code Execution Sandbox Platform Solution for Individuals and Small Teams with MCP"
readmeQualityOk: true
url: "https://github.com/Coooolfan/onlyboxes"
homepage: "https://onlybox.es"
language: "Go"
languages: ["Go"]
languagePcts: [60]
topics: ["mcp", "mcp-server", "sandbox"]
stars: 58
forks: 15
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-07T12:58:10Z"
lastCommitAt: "2026-12-27T15:24:41Z"
lastReleaseAt: "2026-04-01T13:49:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 25
maintainers: ["Coooolfan"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08559453d454f5faba2ba84634b5254df21fd6d684b19267eb0700cb079b623/Coooolfan/onlyboxes"
---

# Onlyboxes

[简体中文](https://github.com/Coooolfan/onlyboxes/blob/HEAD/docs/README.zh-CN.md)

Onlyboxes is a self-hosted code execution sandbox platform for individuals and small teams.

It uses a control-plane (`console`) and execution-plane (`worker`) architecture, and exposes both REST APIs and MCP tools.

## Community / 社区

- Join the QQ group / 加入 QQ 群：[1141980470](https://qm.qq.com/q/CdFn5zRvgY)
- Join the Discord server / 加入 Discord 服务器：[discord.gg/9SHVn5WkAw](https://discord.gg/9SHVn5WkAw)

## Key Features

- Self-hosted all components: control node (`console`) + worker nodes (`worker`)
- Separated control and execution planes:
  - Workers support **horizontal scaling**
  - Workers support multi-language **heterogeneous** implementations
  - Workers support **multiple runtimes**
- Full account system: resource isolation (stateful containers, sessions) between accounts
- MCP tools:
  - `pythonExec`: Python code execution
  - `terminalExec`: stateful terminal sessions
  - `readImage`: model-readable images
- REST API: all MCP tools also available via HTTP + async task API
