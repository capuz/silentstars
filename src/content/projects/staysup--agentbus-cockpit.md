---
repo: "StaysUp/agentbus-cockpit"
name: "agentbus-cockpit"
description: "A reference cockpit for AgentBus: turns, model calls, costs and the full conversation."
readmeQualityOk: true
url: "https://github.com/StaysUp/agentbus-cockpit"
homepage: "https://agentbus.art"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["ai-agents", "claude-code", "codex", "llm", "observability", "react", "typescript"]
stars: 39
forks: 163
openIssues: 27
closedIssues: 38
watchers: 0
contributors: 74
recentReleases: 10
createdAt: "2026-11-06T21:03:04Z"
lastCommitAt: "2026-12-26T20:44:59Z"
lastReleaseAt: "2026-11-14T10:51:59Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 83
undervaluedScore: 54
maintainers: ["B1aZer", "khuntyash", "Kaustubh-1420"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1448745964/cfd89877-172d-4b31-b617-97fa806b847a"
---

**A free, self-hosted browser cockpit for [AgentBus](https://github.com/staysup/agentbus).**

[Quickstart](https://github.com/staysup/agentbus#quickstart) &nbsp;&bull;&nbsp; [Demo](#demo) &nbsp;&bull;&nbsp; [Releases](https://github.com/staysup/agentbus-cockpit/releases)

It shows your agents' sessions, every turn, every model call and its cost. It uses only the public
AgentBus API, so anything it shows, your own program can read too.

**The cockpit ships inside AgentBus.** `agentbus up` serves it on its own address and opens it
signed in. To use it, follow the
[AgentBus Quickstart](https://github.com/staysup/agentbus#quickstart). You do not need this
repository for that.

This repository is for working on the cockpit itself, with its dev server.

## Demo

## Work on the cockpit

You need Node.js 20.19 or later in the 20 line, or 22.12 or later (Vite needs one of these), and a
running AgentBus (`agentbus up`) of the same version.

1. Start AgentBus:

   ```sh
   agentbus up
   ```
