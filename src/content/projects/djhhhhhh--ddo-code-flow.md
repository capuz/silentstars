---
repo: "Djhhhhhh/Ddo-Code-Flow"
name: "Ddo-Code-Flow"
description: "A customizable AI programming pipeline skill"
originalDescription: "一款可定制化的 AI 编程流水线 skill"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Djhhhhhh/Ddo-Code-Flow"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 10
forks: 4
openIssues: 1
closedIssues: 55
watchers: 0
contributors: 6
recentReleases: 2
createdAt: "2026-05-22T18:22:35Z"
lastCommitAt: "2026-12-28T16:08:36Z"
lastReleaseAt: "2026-12-11T19:13:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 65
maintainers: ["Djhhhhhh", "djhhh"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4dd5e90513c3dc0bc0ba8e16b1ddf9ae0fe82c47c8638825561fcb987f7d171/Djhhhhhh/Ddo-Code-Flow"
---

> **Ddo-Code-Flow** is an **explicitly invoked, phase-based task execution skill + zero-dependency deterministic workflow kernel** (lightweight kernel · atomic tasks · open ecosystem): put a task into a chosen workflow, have the agent execute and verify artifacts phase by phase, wait for your decision at human confirmation gates, with all state persisted to disk, supporting checkpoint recovery and native worktree isolation.
>
> Want an intuitive overview first? Open the **[project introduction page](https://ddoai.cn)** (source file [docs/index.html](https://github.com/Djhhhhhh/Ddo-Code-Flow/blob/HEAD/docs/index.html)) — view the interactive workflow tailoring, the three-layer execution architecture, and a full terminal SOP demonstration.

---

## Why use it

Having an AI complete a development task in one go often runs into problems: acting before requirements are aligned, no review of the plan, context stuffed with instructions, mixed rework artifacts, and no way to resume after an interruption. Ddo-Code-Flow does not replace the agent in writing code; instead, it uses a deterministic pipeline to clearly divide responsibilities among three parties:
