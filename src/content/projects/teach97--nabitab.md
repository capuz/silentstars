---
repo: "teach97/nabitab"
name: "nabitab"
description: "Let your AI agents use the Chrome you're already signed in to."
readmeQualityOk: true
url: "https://github.com/teach97/nabitab"
homepage: "https://nabitab.set-up.cloud"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [45, 22]
topics: ["ai-agents", "browser-automation", "browser-use", "cdp", "chrome-extension", "claude-code", "codex", "mcp", "mcp-server", "model-context-protocol"]
stars: 17
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-14T02:31:32Z"
lastCommitAt: "2027-01-01T11:41:34Z"
lastReleaseAt: "2026-12-26T11:58:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 69
undervaluedScore: 45
maintainers: ["teach97"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed4e763a1a7e190f19fbb86ad07ae3e45a345be19b372a029dc1e17927daafb1/teach97/nabitab"
fundingLinks: ["GITHUB:https://github.com/teach97", "KO_FI:https://ko-fi.com/setup_cloud"]
---

# Nabitab

**Let your AI agents use the Chrome you're already signed in to.**

**English** · [한국어](https://github.com/teach97/nabitab/blob/HEAD/README.ko.md) · [日本語](https://github.com/teach97/nabitab/blob/HEAD/README.ja.md) · [简体中文](https://github.com/teach97/nabitab/blob/HEAD/README.zh-CN.md)

[Quick Start](#quick-start) · [Highlights](#highlights) · [Benchmarks](#benchmarks) · [Nabitab vs other agent browsers](#nabitab-vs-other-agent-browsers) · [How it works](#how-it-works) · [Limitations](#limitations) · [Docs](#docs)

[Watch it with sound (25 seconds)](https://nabitab.set-up.cloud/#video)

Nabitab is a browser for AI agents that runs on your real Chrome profile. Your agent works in its own Chrome window, signed in to the same accounts you are: no new browser, no copied profile, no re-login.

Most agent tools launch a separate browser. It is not signed in to your accounts, and sites like Reddit and G2 block the headless ones as bots. Nabitab takes the other route: a Chrome extension and a small Rust host let Claude Code, Codex, or any agent drive the Chrome you already use, from a CLI or an MCP server, without taking your mouse or focus.
