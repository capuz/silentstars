---
repo: "HsMirage/Akhub"
name: "Akhub"
description: "Akhub — A low-cost router essential for both relay stations and personal use, with loss prevention. An AI protocol gateway and intra-group load balancer: mutual conversion between Chat Completions / Responses / Messages, strict priority scheduling, and failover."
originalDescription: "Akhub —— 中转站和私人都必备的低价路由、防亏本--AI 协议网关与组内负载均衡：Chat Completions / Responses / Messages 互转、严格优先级调度与失败切换"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HsMirage/Akhub"
homepage: "https://mirageai.vip"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["ai-gateway", "anthropic", "api-gateway", "llm-gateway", "load-balancer", "openai", "rust"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-06T07:38:03Z"
lastCommitAt: "2026-12-29T15:43:50Z"
lastReleaseAt: "2026-09-21T19:07:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: ["HsMirage"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3298fa353079b5a9790cfb406c512fdf276144b7f6da9d6a4854e67ee3b0e03/HsMirage/Akhub"
---

Akhub forwards requests between Claude Code, Codex CLI, or other clients and model services. The Chat Completions, Responses, and Messages protocols can be converted into one another. The admin console and SQLite are built in, so there is no need to install a separate database or Redis.

## Quick Start

| Runtime environment | Start here |
| --- | --- |
| Docker · x86_64 | Follow the steps below to start. Data is stored in the `akhub-data` volume of the Compose project. |
| Linux · x86_64 | Use the [install script](https://github.com/HsMirage/Akhub/blob/HEAD/install.sh) or see the [systemd deployment guide](https://github.com/HsMirage/Akhub/blob/HEAD/deploy/README.md) |
| Windows · x86_64 | Download `*-setup.exe` from the [latest release](https://github.com/HsMirage/Akhub/releases/latest). The admin console opens automatically after launch. |

The current release supports the x86_64 platform on Linux and Windows. The legacy macOS and Linux ARM64 installers are no longer updated.

### Starting with Docker

Make sure Git and Docker Compose are installed, then run the following commands in a new directory.
