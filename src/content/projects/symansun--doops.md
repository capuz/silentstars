---
repo: "symansun/doops"
name: "doops"
description: "Operate any machine without SSH: DoOps, an auditable remote operations entry point with a public gateway and intranet agents"
originalDescription: "不用 SSH，也能运维任何一台机器 | DoOps：公网 gateway + 内网 agent 的可审计远程运维入口"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/symansun/doops"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [61, 23]
stars: 56
forks: 7
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-07T14:08:57Z"
lastCommitAt: "2026-12-13T18:16:24Z"
lastReleaseAt: "2026-11-14T22:17:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 42
maintainers: ["l8ai-cn"]
openGraphImageUrl: "https://opengraph.githubassets.com/1092e766677f59c6cf55d9d792643b81bf0ac7ca3661dc1f731fd93ffb74aacd/symansun/doops"
---

# DoOps

**An open-source, AI-native operations hub for developers: a unified reverse-tunnel gateway, web console, CLI, IDE Skill, and controlled execution channel.**

DoOps brings the **web console, command-line tool (`doops` CLI), editor AI Skill (`SKILL.md`), open API**, and the **Agent** on each target node behind a single gateway. Users and AI access authorized targets through the unified Gateway, and the target Agent handles AI-driven interactive terminal troubleshooting, DoSql multi-engine database governance, evidence-based Kubernetes & Helm delivery, DoWeb site publishing, Skill-First intelligent inspection, and code workspace synchronization.

The project uses a **Gateway-first** architecture. Target Agents proactively establish reverse WebSocket connections, so managed nodes have **zero inbound ports**. Daily operations go through the gateway, which provides authentication, precise authorization, on-demand materialization of managed credentials, and a fail-closed audit that records each operation before executing it. Scattered SSH keys and a separate SSH session for every operation are no longer needed (initial bootstrapping and gateway host maintenance excepted).
