---
repo: "wjj865-code/dsh-orchestrator"
name: "dsh-orchestrator"
description: "DSH coordination plugin: the main session splits tasks, dispatches sub-sessions, reviews reports, and manages the ledger"
originalDescription: "DSH 协调插件：主会话拆任务、派子会话、看回报、管台账"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wjj865-code/dsh-orchestrator"
homepage: "https://www.npmjs.com/package/@wjj865-code/dsh-orchestrator"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [69, 30]
topics: ["dsh-plugin", "dsh-plugin-desktop", "dsh-plugin-market"]
stars: 19
forks: 4
openIssues: 3
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-14T05:30:23Z"
lastCommitAt: "2026-12-16T02:08:58Z"
lastReleaseAt: "2026-11-29T09:27:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 55
maintainers: ["wjj865-code", "Lzzdyyy"]
openGraphImageUrl: "https://opengraph.githubassets.com/256b831af97b975695af4ef2fe79c3abb3f287b27de9ce9d25a74a2621f1e0c8/wjj865-code/dsh-orchestrator"
---

# dsh-orchestrator

In (DSH), you only need to state your requirements in one session. The coordinator divides the work among multiple AIs and then summarizes the results for you.

## Features: What does it add beyond the original DSH?

DSH itself already lets multiple AIs work together, and it has a team task board. This plugin mainly helps you arrange the division of labor, track progress, and check before delivery whether the code has been verified.

| Feature | What it helps you do |
| --- | --- |
| One entry point for managing multiple projects | Name the project in the Main Session, and the assistant will help you find the workspace and start a new session or continue the previous task. |
| Division of labor by task | The coordinator assigns who investigates problems, who changes code, and who reviews. Independent work can run at the same time; work with ordering requirements is done in sequence. |
