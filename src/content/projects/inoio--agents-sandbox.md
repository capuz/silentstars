---
repo: "inoio/agents-sandbox"
name: "agents-sandbox"
description: "Sandbox for AI coding agents (Claude Code, opencode, pi): runs each project in an isolated microVM with host-side secret injection. Linux/KVM & macOS."
readmeQualityOk: true
url: "https://github.com/inoio/agents-sandbox"
homepage: "https://inoio.github.io/agents-sandbox/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agentic", "agentic-ai", "agentic-workflow", "sandboxing", "ai-agents", "apple-silicon", "claude-code", "cli", "coding-agents", "golang"]
stars: 105
forks: 13
openIssues: 91
closedIssues: 494
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-08-21T11:29:54Z"
lastCommitAt: "2027-01-02T10:27:40Z"
lastReleaseAt: "2026-12-31T18:13:36Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 38
maintainers: ["magro", "neurolabs"]
openGraphImageUrl: "https://opengraph.githubassets.com/9612c7fd2d0df86b8ed1dd10c45be91d01138e8000d39d8baf334fb405ab54e9/inoio/agents-sandbox"
discussionCount: 5
---

# agents-sandbox

agents-sandbox allows you to isolate your coding agents from the rest of your dev environment. You are put in control over what parts of your host machine and network environment are available to each agent. agents-sandbox acts as a launcher for coding agents such as [OpenCode 2](https://opencode.ai),
[Claude Code](https://claude.com/product/claude-code), [Codex](https://github.com/openai/codex), and [pi](https://pi.dev) — see
[all supported agents](https://inoio.github.io/agents-sandbox/configuration/agent.html#built-in-agents). It builds or reuses a dedicated [microsandbox](https://microsandbox.dev/) VM per
project and agent, then attaches the selected agent inside that VM. A system-wide microsandbox installation is not
required: agents-sandbox provisions its own isolated runtime under its data directory, never uses `~/.microsandbox` as
its runtime, and never writes to it (the one-time migration reads it only to copy your old volumes).
