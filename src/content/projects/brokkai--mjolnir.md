---
repo: "BrokkAi/mjolnir"
name: "mjolnir"
description: "Manage Codex, Claude Code, Muse Code, Kimi Code, Grok Build, and DeepSeek Harness with durable sessions, isolated environments, quotas, and remote control. A Rust terminal and web control plane for Agent Client Protocol (ACP) coding agents."
readmeQualityOk: true
url: "https://github.com/BrokkAi/mjolnir"
homepage: "https://mjolnir.slopcop.com/"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["acp", "agent-client-protocol", "ai-agent", "automation", "code-review", "coding-agent", "headless", "multi-agent", "rust", "tui"]
stars: 144
forks: 15
openIssues: 259
closedIssues: 1405
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-05-18T11:35:20Z"
lastCommitAt: "2026-12-24T12:35:29Z"
lastReleaseAt: "2026-06-04T09:09:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 34
maintainers: ["jbellis"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d20b2def23a63f254f0f2be6cdb6624e5c60fa95bd14176fe48fb6e4edc5530/BrokkAi/mjolnir"
---

# Mjolnir

**Run many coding agents at once, and keep them working when you walk away.**

Mjolnir (`mj`) is a terminal dashboard and background service for Claude Code,
Codex, Kimi Code, Grok Build, Muse Code, OpenCode, DSH, and Antigravity. Each session runs
on your laptop, in a container, on any machine you can SSH to, or on EC2, and
keeps going after you close the terminal. You can move a session to another
account, another agent, or another machine without starting over.

By default, Mjolnir sends recent conversation text to **Jev**, a hosted
classifier (Fastino's GLiDE, reached through a Brokk-run proxy). It uses Jev to
tell when an agent is waiting for you or has finished. Turn it off in
**Settings → Privacy** or with `[jev] enabled = false` in `config.toml`; the
[security page](https://mjolnir.brokk.ai/security/#what-leaves-this-machine-by-default)
lists everything that leaves your machine.

[Documentation](https://mjolnir.brokk.ai/) ·
[Quickstart](https://mjolnir.brokk.ai/quickstart/) ·
[Releases](https://github.com/BrokkAi/mjolnir/releases)
