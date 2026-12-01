---
repo: "fluxvita/saveslot"
name: "saveslot"
description: "The open-source database all your AI tools share."
readmeQualityOk: true
url: "https://github.com/fluxvita/saveslot"
homepage: "https://saveslot.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["agent-infrastructure", "agent-memory", "agent-state", "ai-agents", "mcp", "open-source", "personal-ai", "ai-memory", "claude", "database"]
stars: 11
forks: 4
openIssues: 76
closedIssues: 33
watchers: 2
contributors: 6
recentReleases: 5
createdAt: "2026-11-09T15:34:58Z"
lastCommitAt: "2026-12-01T12:00:35Z"
lastReleaseAt: "2026-12-01T08:26:33Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 54
maintainers: ["xihera", "signalband", "FlyingDuck"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1451548377/5aa41a5a-2333-4972-aad9-e2aad736dad1"
discussionCount: 5
---

# saveslot

English · [简体中文](https://github.com/fluxvita/saveslot/blob/HEAD/README.zh-CN.md)

**saveslot is the open-source database all your AI tools share.** Tell one agent you ran 5 km; ask another how far you ran this week. Every value keeps its sources and its history, and the data stays yours.

## Get started

You need macOS or a Linux with glibc, and Node 24.22.1 or later on the 24 line, or 26.12.1 or later. musl distributions such as Alpine, `node:alpine` images included, are not supported yet.

```sh
npm install -g @fluxvita/saveslot
saveslot setup      # pick the running template; it adds saveslot to the agents it finds, such as Claude Code and Codex
```

Then tell your agent:

> I ran 5 km this morning in 28 minutes, felt easy.

The first time, Claude Code asks whether the agent may use saveslot's tools; allow it. The run is now on record, with your words as its evidence: ask any connected agent about it, or run `saveslot query health.runs`.
