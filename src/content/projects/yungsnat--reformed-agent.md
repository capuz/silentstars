---
repo: "yungSNAT/reformed-agent"
name: "reformed-agent"
description: "Reformed Agent: a Rust port of Hermes Agent that runs without Python or Node.js."
readmeQualityOk: true
url: "https://github.com/yungSNAT/reformed-agent"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["ai-agent", "cli", "coding-agents", "developer-tools", "mcp", "rust", "tui", "hermes-agent", "llm"]
stars: 295
forks: 11
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-11-09T10:47:38Z"
lastCommitAt: "2026-12-05T19:20:07Z"
lastReleaseAt: "2026-11-24T11:10:50Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 20
maintainers: ["yungSNAT", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1451242298/01b61059-5d7a-4656-9f7d-c2f0ffbd2872"
---

[Install](#install) · [Use](#use) · [Against Hermes Agent](#against-hermes-agent) · [Against OpenClaw](#against-openclaw) · [Status](#status) · [Footprint](#footprint) · [What Reformed changes](#what-reformed-changes) · [Documentation](#documentation) · [Development](#development) · [Inherited from Ultra](#inherited-from-hermes-agent-ultra) · [Credits](#credits) · [Licence](#licence)

Reformed Agent is a Rust port of Hermes Agent and a Rust-first autonomous agent runtime that you run from the command line or through chat platforms. It installs as Rust binaries and needs no Python or Node.js runtime. It aims at functional parity with `NousResearch/hermes-agent`, is a fork of [Hermes Agent Ultra](https://github.com/sheawinkler/hermes-agent-ultra) and keeps its reliability, security and operator-control layer. Upstream's source installer, by contrast, adds Python 3.14, Node.js, npm, pnpm, ripgrep and FFmpeg; tools that call another program, such as FFmpeg for video or `npx` for some MCP servers, still need it.

## Install

### Prebuilt binaries

Linux and macOS (`x86_64`, `aarch64`):
