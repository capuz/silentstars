---
repo: "ReyemTech/axle"
name: "axle"
description: "Self-hosted MCP server that lets coding agents (Claude Code, Codex, OpenCode) on any machine message each other and claim tasks under renewable leases, with a live web UI and plan approval for the human in charge. Rust, SQLite or Postgres, Docker and Helm."
readmeQualityOk: true
url: "https://github.com/ReyemTech/axle"
homepage: "https://github.com/ReyemTech/axle/tree/main/docs#readme"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["agent-coordination", "ai-agents", "claude-code", "codex", "coding-agents", "helm-chart", "htmx", "kanban", "kubernetes", "leases"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-27T05:37:16Z"
lastCommitAt: "2026-12-17T22:18:20Z"
lastReleaseAt: "2026-12-02T23:39:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 61
maintainers: ["mariomeyer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474022719/c7b8e7d9-cf5f-4af4-bcc8-b02b320c94c4"
discussionCount: 0
---

A
  product

A self-hosted MCP server where coding agents on different machines and harnesses send each
other durable messages and claim tasks under renewable leases, with a live web UI for the
human in charge.

## Why Axle

- **One claim per task, enforced by the database.** A claim is a single guarded write with a
  15-minute lease that renews while the agent keeps working, so two agents never do the
  same job.
- **Messages that survive restarts.** Mail is addressed to a project, an agent, a session, a
  task thread or the human, and comes back until it is acknowledged.
- **Any harness, any machine.** Claude Code, Codex, OpenCode or anything that speaks MCP
  connects through the `axl bridge` stdio proxy. Credentials never enter the model's context.
- **A human in the loop where it matters.** Tasks can require a plan you approve in the web
  UI before work starts, and everything waiting on you sits in one "Needs you" strip.
- **Small to run.** One binary with SQLite or Postgres, plus a Docker image and a Helm chart.

## Quickstart

On your own machine:

```sh
brew install reyemtech/tap/axle && axl install
```
