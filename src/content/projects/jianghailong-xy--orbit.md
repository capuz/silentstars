---
repo: "jianghailong-xy/orbit"
name: "orbit"
description: "Self-hosted mission control for coding agents"
readmeQualityOk: true
url: "https://github.com/jianghailong-xy/orbit"
homepage: "https://github.com/jianghailong-xy/orbit/blob/main/docs/README.md"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [52]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "developer-tools", "docker", "golang", "opencode", "postgresql", "self-hosted"]
stars: 9
forks: 8
openIssues: 5
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-15T00:25:41Z"
lastCommitAt: "2026-12-03T02:49:16Z"
lastReleaseAt: "2026-06-26T12:15:14Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 61
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/881d50829022cf05ee5da663290b75db661eb08384eb0106978ab81cb5833958/jianghailong-xy/orbit"
discussionCount: 2
---

Run coding agents on your own machines. Keep the plan, history, and controls in one self-hosted place.

Orbit is for small engineering and infrastructure teams already running coding agents against private code or
internal systems; individual power users coordinating several agent sessions across machines are a good secondary
audience. It keeps work visible and resumable across sessions, machines, and context windows, while execution
stays on machines you choose.

> **Note**
>
> Orbit is self-hosted: you operate the server, register runners, install and authenticate an agent runtime, and
> choose the access controls, TLS, backups, and host hardening. It is not a managed SaaS, a no-setup autonomous
> coding service, or a security sandbox.

## Three launch scenarios

The names and order follow the [launch messaging brief](https://github.com/jianghailong-xy/orbit/blob/HEAD/docs/messaging-brief.md).

**1. Work that outlives a chat.** Turn a multi-day migration, refactor, or test rescue into a durable task graph.
Dependencies, comments, and session history survive context limits, restarts, and a closed browser, so the next
session continues without reconstructing the plan.
