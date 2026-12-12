---
repo: "constellation-works/orbit"
name: "orbit"
description: "Local-first agentic software factory. Agents file tasks, Orbit lands them from sandboxed worktrees, and every step is audited. Works with Claude Code, Codex, Grok, Agy and Muse. No telemetry."
readmeQualityOk: true
url: "https://github.com/constellation-works/orbit"
homepage: "https://orbit-cli.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["cli", "local-first", "rust", "claude-code", "codex", "agent-orchestration", "ai-agents", "audit-log", "developer-tools", "github-copilot"]
stars: 24
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-15T18:23:29Z"
lastCommitAt: "2026-12-12T21:31:26Z"
lastReleaseAt: "2026-05-17T09:18:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 54
maintainers: ["orbit-agent-01", "danieljhkim"]
openGraphImageUrl: "https://opengraph.githubassets.com/94e71e77826fd4d5115657ccd6331c97d94588b86e9fe1b6d3991b240e67228d/constellation-works/orbit"
discussionCount: 1
---

Orbit is a local-first runtime for coding agents. Keep using your authenticated agent CLI; Orbit adds a durable task queue, sandboxed worktrees, file locks for parallel runs, a gated delivery pipeline, and an audit log.

Orbit is pre-1.0. It runs on macOS and Linux (x64 and arm64), and on Windows only through [WSL2](https://github.com/constellation-works/orbit/blob/HEAD/docs/runbooks/RB-23-windows-wsl2.md), not yet verified on a Windows host.

**Why:** fast agents make planning, review, and traceability easy to lose. Orbit keeps the prompt, plan, and review behind every change, with a task ID on every workflow commit.

- **Single binary, no cloud.** State lives in `~/.orbit` and `.orbit/`; Orbit sends no telemetry.
- **Bring your own agents.** Use the provider CLIs you already have authenticated, without giving Orbit API keys.
- **MIT licensed.** No paid tier or hosted offering.
