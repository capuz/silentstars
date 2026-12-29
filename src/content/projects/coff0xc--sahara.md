---
repo: "Coff0xc/sahara"
name: "sahara"
description: "Sahara is an open-source honeypot platform for security investigations, developer testing and education. Simulated services, event timelines, case management and verifiable evidence."
readmeQualityOk: true
url: "https://github.com/Coff0xc/sahara"
homepage: "https://github.com/Coff0xc/agentharbor"
language: "Go"
languages: ["Go"]
languagePcts: [75]
topics: ["deception", "golang", "honeypot", "security", "ssh", "threat-intelligence", "canary", "decoy", "docker", "http"]
stars: 7
forks: 2
openIssues: 20
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-30T10:11:38Z"
lastCommitAt: "2026-12-29T12:42:28Z"
lastReleaseAt: "2026-11-30T10:15:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 80
undervaluedScore: 48
maintainers: ["Coff0xc", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/96d5ede6c161c36601c066c31677d905b972028c820413fe9fbd836bc26513af/Coff0xc/sahara"
---

**Sahara is a self-hosted honeypot platform for investigating human, scripted and AI agent activity.** Give visitors a synthetic workplace with web apps, a virtual SSH shell and MCP tools. Follow the choices they make, even when a task moves from one service to another.

**The first case you can reproduce** · Two sessions tried to submit a read-only plan. Both writes were blocked. Open the two sessions to compare what each saw, which clues they followed and where they tried to change state. The demo runs on loopback with synthetic data and needs no model key.

## Quick start

Install [Go 1.27.5 or later](https://github.com/Coff0xc/sahara/blob/HEAD/go.mod), then run the disposable workbench from a checkout.

```bash
git clone https://github.com/Coff0xc/sahara.git
cd sahara
go run ./eval/agent-lab -workbench
```
