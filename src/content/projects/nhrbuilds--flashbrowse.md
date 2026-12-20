---
repo: "nhrbuilds/flashbrowse"
name: "flashbrowse"
description: "Token-compressed, AXTree-native headless browser controller and MCP server for AI agents. Sub-100ms CDP automation in pure Rust. Zero Python."
readmeQualityOk: true
url: "https://github.com/nhrbuilds/flashbrowse"
homepage: "https://nhrdev.com/flashbrowse"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["ai-agents", "ax-tree", "browser-automation", "browser-controller", "flashbrowser", "headless-browser", "playwright", "puppeteer", "token-optimization"]
stars: 124
forks: 11
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-08T02:11:21Z"
lastCommitAt: "2026-12-20T14:45:40Z"
lastReleaseAt: "2026-11-29T12:40:06Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 38
maintainers: ["nowshad-hossain-rahat"]
openGraphImageUrl: "https://opengraph.githubassets.com/81c6d1b64dd9b6373c327f0b2a5c1067677ebf6057deded96307a1d253ee30de/nhrbuilds/flashbrowse"
---

# flashbrowse

A single-binary browser controller and token-compression engine for LLM agents,
written in Rust. Official documentation is at [nhrdev.com/flashbrowse/docs](https://nhrdev.com/flashbrowse/docs).

- Uses Chrome through the Chrome DevTools Protocol (default, with POSIX pipe
  transport where supported and WebSocket transport for attachment and
  persistent sessions) or Firefox natively through WebDriver BiDi (`--engine firefox`).
- Compresses the accessibility tree into an action-oriented text view while
  preserving visible content and document order.
- Provides a native MCP stdio server for Claude Code, Cursor, Codex, and other
  MCP clients.
- Runs without Python, Node, or JVM dependencies. Chrome or Firefox is a
  separate system dependency: `flashbrowse setup` downloads a managed Chrome
  for Testing build, or point flashbrowse at an installed Chrome or Firefox.

Stealth helps with basic bot checks, but does not hide canvas, audio, or TLS
fingerprints. `select` matches an option's text or value. Markdown extraction
is lightweight and does not replace a full article parser.
