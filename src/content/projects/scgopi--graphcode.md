---
repo: "scgopi/GraphCode"
name: "GraphCode"
description: "Graph Engineering, simplified — with GraphCode. #graphcode"
readmeQualityOk: true
url: "https://github.com/scgopi/GraphCode"
homepage: "https://graphcode.app"
language: "Swift"
languages: ["Swift", "Zig", "PowerShell"]
languagePcts: [34, 30, 29]
topics: ["agent-orchestration", "ai-agents", "claude-code", "macos", "swift", "ai-coding-agent", "ai-orchestration", "coding-agent", "multi-agent", "parallel-agents"]
stars: 170
forks: 20
openIssues: 127
closedIssues: 141
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2026-07-26T03:30:32Z"
lastCommitAt: "2026-12-21T19:47:05Z"
lastReleaseAt: "2026-07-29T21:24:57Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 28
maintainers: ["scgopi", "coneilen", "ZekeAranyLucas"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1312466494/91e38e69-a2fb-4d60-bf6e-b400d876a5fd"
discussionCount: 2
---

You can run one coding-agent session in a terminal. GraphCode lets you run ten — connected, unattended, and
still yours to attach to and correct mid-run. Each node is a unit of work inside a real CLI coding-agent
session: **Claude Code, GitHub Copilot CLI, Codex, OpenCode, pi, or Antigravity**, chosen per loop. Each edge is a hand-off,
message, or spawn between them, and an edge never asks which agent is on either end — a Codex loop hands off
to a Claude Code loop that messages a Copilot one. They are live terminals, not headless jobs.

**[Graph Engineering, simplified →](https://graphcode.app/)** — the mental model, then the machinery.

## How it works

Every loop type is "an agent runs repeatedly" — they differ in what *you* stop doing:
