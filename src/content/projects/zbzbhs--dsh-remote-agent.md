---
repo: "zbzbhs/dsh-remote-agent"
name: "dsh-remote-agent"
description: "Turn another computer into a remote agent worker for your DSH: tasks run & persist on the worker, the hub only receives a handoff summary + artifact manifest"
originalDescription: "把另一台电脑变成你 DSH 的远程 Agent 同事：任务在副机本地持久跑，主机只收 handoff 摘要与产物清单 | Turn another computer into a remote agent worker for your DSH: tasks run & persist on the worker, the hub only receives a handoff summary + artifact manifest"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zbzbhs/dsh-remote-agent"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["deepseek-harness", "dsh", "dsh-plugin", "ai-agents", "cordis", "cordis-plugin", "developer-tools", "distributed", "llm", "multi-agent"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-13T08:57:49Z"
lastCommitAt: "2026-12-29T11:59:43Z"
lastReleaseAt: "2026-10-20T04:38:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 64
maintainers: ["zbzbhs"]
openGraphImageUrl: "https://opengraph.githubassets.com/941581a123266b7570bdb8c994ba977968ccd5d71dd48404f4ee633901337437/zbzbhs/dsh-remote-agent"
---

# dsh-remote-agent

**Simplified Chinese** | [English](https://github.com/zbzbhs/dsh-remote-agent/blob/HEAD/README.en.md)

Turn another computer into a **remote agent colleague** for your DSH.

The secondary machine has its own DSH and an independent agent loop, and its tasks run persistently on that machine. The main computer only receives the **handoff result card** and the **artifact manifest**. Deliverables must be explicitly pulled across.

```
┌─────────────── Main computer (hub) ─────────┐
│  DSH · models · session logs · all creds   │
│  ┌─ dsh-remote-agent ────────────────────┐ │
│  │ 24 remote_* tools + Web panel         │ │
│  └───────────────────────────────────────┘ │
└──────────────────▲─────────────────────────┘
                   │ Node dials in (direct / relay)
┌──────────────────┴─────────────────────────┐
│  ┌─ Secondary computer (worker) ─────────┐ │
│  │  Independent agent loop · own context │ │
│  │  D:\work\**  intermediate artifacts stay here │
│  └───────────────────────────────────────┘ │
└────────────────────────────────────────────┘
```
