---
repo: "cirwel/unitares"
name: "unitares"
description: "Accountability infrastructure for long-running AI agents. A self-hosted server where Claude Code, Codex, and other MCP agents share findings, edit leases, review, and outcomes."
readmeQualityOk: true
url: "https://github.com/cirwel/unitares"
homepage: "https://cirwel.org"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai-agents", "governance", "mcp", "multi-agent-systems", "python", "agent-evaluation", "agent-observability", "observability", "runtime-governance", "agent-governance"]
stars: 8
forks: 0
openIssues: 22
closedIssues: 274
watchers: 2
contributors: 5
recentReleases: 10
createdAt: "2025-12-04T22:24:08Z"
lastCommitAt: "2027-01-02T09:42:41Z"
lastReleaseAt: "2026-12-31T08:35:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 83
maintainers: ["unitares-agents[bot]", "dependabot[bot]", "unitares-pr-relay[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1110227889/7bda47a9-b1a0-4274-8064-c7fbd9692bb3"
fundingLinks: ["GITHUB:https://github.com/cirwel"]
discussionCount: 0
---

### Accountability infrastructure for long-running AI agents.

One shared record for your AI coding agents: what each one found, what is still open, and which files are taken.

**[Install in one command](#install)** · **[Client compatibility](https://github.com/cirwel/unitares/blob/HEAD/docs/integration/MCP_CLIENTS.md#routes)** · **[See a recorded example](https://cirwel.github.io/unitares/demo.html)** · **[Overview](https://cirwel.github.io/unitares/)**

## The problem

AI coding agents keep separate conversations and private memories. That can cause problems when you run several agents or start a new session.

- Two sessions edit the same file at once.
- A new session chases a bug that an earlier one already ruled out.
- A reviewer's objection stays in an old chat that the next session never reads.

## What UNITARES does

UNITARES is a server you run yourself. Your agents share one record through it and coordinate through it, whichever tool or model they use.
