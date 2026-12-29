---
repo: "inoio/agents-sandbox"
name: "agents-sandbox"
description: "Sandbox for AI coding agents (Claude Code, opencode, pi): runs each project in an isolated microVM with host-side secret injection. Linux/KVM & macOS."
readmeQualityOk: true
url: "https://github.com/inoio/agents-sandbox"
homepage: "https://inoio.github.io/agents-sandbox/"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["agentic", "agentic-ai", "agentic-workflow", "sandboxing", "ai-agents", "apple-silicon", "claude-code", "cli", "coding-agents", "golang"]
stars: 103
forks: 13
openIssues: 113
closedIssues: 427
watchers: 1
contributors: 9
recentReleases: 5
createdAt: "2026-08-21T11:29:54Z"
lastCommitAt: "2026-12-29T13:09:05Z"
lastReleaseAt: "2026-11-14T17:03:14Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 96
undervaluedScore: 38
maintainers: ["magro", "neurolabs"]
openGraphImageUrl: "https://opengraph.githubassets.com/9502ff1a1f8e1c985a06708da2e2dee9d1136db93eb47fe870f91325abe0c144/inoio/agents-sandbox"
discussionCount: 5
---

# agents-sandbox

agents-sandbox allows you to isolate your coding agents from the rest of your dev environment. You are put in control over what parts of your host machine and network environment are available to each agent. agents-sandbox acts as a launcher for coding agents such as [OpenCode 2](https://opencode.ai),
[Claude Code](https://claude.com/product/claude-code), [Codex](https://github.com/openai/codex), and [pi](https://pi.dev) — see
[all supported agents](https://inoio.github.io/agents-sandbox/configuration/agent.html#built-in-agents). It builds or reuses a dedicated [microsandbox](https://microsandbox.dev/) VM per
project and agent, then attaches the selected agent inside that VM. A system-wide microsandbox installation is not
required: agents-sandbox provisions its own isolated runtime under its data directory, never uses `~/.microsandbox` as
its runtime, and never writes to it (the one-time migration reads it only to copy your old volumes).
