---
repo: "DivyanshGolyan/rui"
name: "rui"
description: "Durably run 4,500 concurrent agents from your app in 30 MB. TypeScript client, and a TUI."
readmeQualityOk: true
url: "https://github.com/DivyanshGolyan/rui"
homepage: "https://ruicode.com"
language: "Zig"
languages: ["Zig"]
languagePcts: [99]
stars: 12
forks: 1
openIssues: 38
closedIssues: 991
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-08-24T12:07:01Z"
lastCommitAt: "2026-12-29T17:59:01Z"
lastReleaseAt: "2026-10-25T11:54:49Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 59
maintainers: ["DivyanshGolyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/60edffc28d13578a0344544bb85b3636d29a883fdfda1017b4b620499ef9a4ab/DivyanshGolyan/rui"
---

# Rui

Rui is an agent harness.
Run 4,500 durable agents at once from your app in 30 MB.

[What that number measures](https://github.com/DivyanshGolyan/rui/blob/HEAD/docs/memory.md).

## Beside other harnesses

Private memory in MB with 100 agents, each holding a model call open, on one 4-core Linux machine on 3 December 2026.

| Harness | Memory |
| --- | ---: |
| Rui | 5.2 |
| pi SDK, all agents in one Node process | 111.7 |
| Codex app-server | 164.5 |
| OpenCode | 1,300.2 |

[How this was measured](https://github.com/DivyanshGolyan/rui/blob/HEAD/docs/memory.md#comparison-on-linux).

## Start an agent from TypeScript

Install with `npm install ruicode` on Node.js 22.6+.
It brings the matching `rui` executable and starts it for you.
