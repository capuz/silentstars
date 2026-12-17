---
repo: "xbzbing/dsh-openviking-manager"
name: "dsh-openviking-manager"
description: "DSH config UI for OpenViking: connection and user-key setup, local diagnostics, a per-session memory toggle, plus memory isolation and recall tuning (score threshold, item limit, query expansion, excluded URIs)."
originalDescription: "OpenViking 的 DSH 配置管理 UI：连接与用户 Key 配置、本机诊断、会话级记忆开关，以及记忆隔离与召回调优（分数阈值 / 注入条数 / 查询扩写 / 排除 URI）。 | DSH config UI for OpenViking: connection and user-key setup, local diagnostics, a per-session memory toggle, plus memory isolation and recall tuning (score threshold, item limit, query expansion, excluded URIs)."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xbzbing/dsh-openviking-manager"
homepage: "https://www.npmjs.com/package/dsh-openviking-manager"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [56, 44]
topics: ["dsh", "dsh-plugin", "openviking"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-20T03:34:25Z"
lastCommitAt: "2026-12-17T11:27:00Z"
lastReleaseAt: "2026-09-25T14:20:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 68
maintainers: ["xbzbing"]
openGraphImageUrl: "https://opengraph.githubassets.com/d46d579354ace6a7708737ba42566bb74372b745b4568dd65fc50155cbcf2438/xbzbing/dsh-openviking-manager"
---

# dsh-openviking-manager

[English](https://github.com/xbzbing/dsh-openviking-manager/blob/HEAD/README.en.md) | Simplified Chinese

`dsh-openviking-manager` is a DSH Web UI plugin for managing client connections, user keys, and memory-related settings for an existing OpenViking service. It also provides per-session read/write/off switches. Memory sync, commit, and recall are still handled by the official [`@openviking/dsh-memory-plugin`](https://www.npmjs.com/package/@openviking/dsh-memory-plugin). This plugin only writes the configuration keys declared by the official plugin and its own preference file.

OpenViking is an open-source context database from Volcano Engine, designed for AI agents. For installation and configuration, see the official docs: [DeepSeek Harness memory plugin](https://docs.openviking.ai/zh/agent-integrations/17-dsh).

## Installation

```bash
# Official memory plugin
dsh plugin --profile web add @openviking/dsh-memory-plugin@latest
# This manager
dsh plugin --profile web add dsh-openviking-manager@latest
```
