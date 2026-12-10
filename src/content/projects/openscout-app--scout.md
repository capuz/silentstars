---
repo: "openscout-app/scout"
name: "scout"
description: "Your personal agent cloud: a local control plane and mesh network for coding agents."
readmeQualityOk: true
url: "https://github.com/openscout-app/scout"
homepage: "https://openscout.app/scout"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent-coordination", "ai-agents", "bun", "cli", "codex", "local-first", "multi-agent", "typescript"]
stars: 14
forks: 3
openIssues: 0
closedIssues: 39
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-08-21T01:05:50Z"
lastCommitAt: "2026-12-10T18:47:19Z"
lastReleaseAt: "2026-09-20T03:19:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["arach"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1341272847/a13d3b18-769e-431f-b8e6-b2a13f9520cc"
---

# Scout

Scout is the local runtime that coordinates coding agents on a host. It connects
Claude Code, Codex, and other harnesses through one model for identity, routing,
requests, replies, and durable work. Mesh connects runtimes across trusted hosts.

Keep using your existing agent tools and provider accounts. Scout supplies the
runtime, harness adapters, session observation and extraction, CLI, TUI, and
host side of phone pairing. The terminal is the core's interface.

The Mac, iOS, Android, and web apps are separate clients built on this core.
Their source is not in this repository, and the npm package includes no web app.
Hosted services are also separate. You can build your own interface without
adopting any of those clients or services.

[What lives where](#what-lives-where) · [Install](#install-and-first-run) ·
[Terminal workflows](#terminal-workflows) · [MCP Apps and plugins](#mcp-apps-and-ade-plugins) ·
[Build an interface](#build-your-own-interface)
