---
repo: "Ami-Khokhar/agent-relay"
name: "agent-relay"
description: "Local HTTP + MCP relay for delegating new tasks between coding agents"
readmeQualityOk: true
url: "https://github.com/Ami-Khokhar/agent-relay"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 5
forks: 0
openIssues: 24
closedIssues: 259
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-09-23T12:29:33Z"
lastCommitAt: "2026-12-12T18:58:50Z"
lastReleaseAt: "2026-12-06T18:39:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 57
maintainers: ["Ami-Khokhar"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b3a7755ba9469d7609435e74ed15e5a47fe3fba197c0dd93ec68087fc1256fd/Ami-Khokhar/agent-relay"
---

# Local agent relay

One agent can submit a task to another agent through a small local HTTP service. The relay owns task IDs, status, cancellation, timeouts, and a registry of adapters. An MCP stdio entry point exposes the same service as tools to orchestrating agents.

For longer projects, [agent teams](https://github.com/Ami-Khokhar/agent-relay/blob/HEAD/docs/team-board.md) add a lead-managed roster,
durable assignments and addressed discussions, separate editing worktrees, and a
read-only browser board at `/board/`. The user continues talking to the lead in
their existing client; worker discussions are available in the board's side panel.

## Start here

[Development map and checks](https://github.com/Ami-Khokhar/agent-relay/blob/HEAD/docs/development.md) helps contributors and agents
find the right tests. Run `python3 scripts/verify.py fast` from the repository root.

[Cloud Doorway operator guide](https://github.com/Ami-Khokhar/agent-relay/blob/HEAD/docs/funnel-doorway.md) covers the opt-in
MCP listener, connector grants and screened task routing. The offline console
below is a design preview.
