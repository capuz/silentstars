---
repo: "AlaIchhe/dsh-qwenwork-connect"
name: "dsh-qwenwork-connect"
description: "DSH model provider for QwenWork (千问办公): device flow login, official gateway, tool-calling support"
originalDescription: "千问办公（QwenWork）的 DSH 模型提供方：device flow 登录、官方网关、支持工具调用"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AlaIchhe/dsh-qwenwork-connect"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["dsh", "dsh-plugin", "qwenwork"]
stars: 7
forks: 6
openIssues: 0
closedIssues: 17
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-11T08:43:02Z"
lastCommitAt: "2026-12-25T03:52:34Z"
lastReleaseAt: "2026-11-29T07:49:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 75
maintainers: ["dd-luka", "AlaIchhe", "zuosus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9609a8e8795b4eaa86086c9c6a8182b15cc068302d35cb78ca450dbcb308caf/AlaIchhe/dsh-qwenwork-connect"
---

QwenWork Connect is a third-party model plugin for DeepSeek Harness (DSH). After you log in to the domestic (.cn) or international (.ai) edition of QwenWork, you can select models directly in DSH's model picker and check your remaining credits next to the input box. There's no need to enter model IDs manually or run a separate local proxy.

## Quick Start

### 1. Prepare the environment

Prepare a QwenWork account with available models and quota. The steps below use DSH Web as an example.

| Environment | Plugin support range |
| --- | --- |
| DSH | 0.3.x (`>=0.3.0-rc.1`) and 0.4.x (`>=0.4.0-alpha.1`), see [version declaration](https://github.com/AlaIchhe/dsh-qwenwork-connect/blob/HEAD/package.json) |
| Node.js | `24.22.3` or later |

> **Migrating from another plugin?** If a plugin that registers `qwenwork` or `qwenwork-intl` is already enabled (such as `dsh-qwenwork-connector`), disable it first to avoid duplicate registration.

### 2. Install the plugin

On the machine running DSH, install into the `web` profile:

```sh
dsh plugin --profile web add dsh-qwenwork-connect
```
