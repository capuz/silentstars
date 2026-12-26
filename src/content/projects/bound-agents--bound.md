---
repo: "bound-agents/bound"
name: "bound"
description: "(WIP; do not use) Agents, anywhere"
readmeQualityOk: true
url: "https://github.com/bound-agents/bound"
homepage: "https://bound-agents.github.io/bound/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 6
forks: 2
openIssues: 79
closedIssues: 745
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-03-21T13:25:47Z"
lastCommitAt: "2026-12-26T20:45:00Z"
lastReleaseAt: "2026-04-12T01:29:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 74
maintainers: ["polaris-is-online"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd67bd0e27f6d7f6a8408bdd6083020ac1546e41253397308022ca9e888fe494/bound-agents/bound"
---

# Bound

**Warning: Bound is still very experimental and has approximately negative stability guarantees. You are free to play with it, but I do not currently advise relying on it unless you want to fork it for your own needs. I would like for it to have positive stability guarantees and be something people can rely on eventually. -Kara**

Bound is a personal agent that maintains state across multiple hosts. Messages, memory, files, and tasks replicate between a laptop and a cloud VM over an encrypted sync protocol, so every interface sees the same agent with the same context. Model selection is cluster-wide — inference is routed to the right backend and host automatically, with fallback. The scheduler runs tasks on cron schedules, time delays, or events; tasks can depend on one another and, in a cluster, run on exactly one host. The agent accumulates a knowledge graph across sessions that surfaces in context automatically.
