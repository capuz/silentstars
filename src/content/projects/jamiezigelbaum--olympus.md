---
repo: "jamiezigelbaum/Olympus"
name: "Olympus"
description: "Local-first personal memory engine & OpenClaw/MCP plugin (2.0). Keep your confidential things confidential across ChatGPT, Claude, Grok, Codex, Claude Code, and OpenClaw."
readmeQualityOk: true
url: "https://github.com/jamiezigelbaum/Olympus"
homepage: "https://olympusplugin.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["local-first", "openclaw", "personal-data", "privacy", "rag", "chatgpt", "claude", "mcp-server", "passkeys", "sqlite"]
stars: 19
forks: 2
openIssues: 151
closedIssues: 271
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-03T12:53:32Z"
lastCommitAt: "2026-12-15T09:56:05Z"
lastReleaseAt: "2026-11-03T19:47:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 51
maintainers: ["jamiezigelbaum"]
openGraphImageUrl: "https://opengraph.githubassets.com/b9d843af6b3de087f91acd114d4d668e501d76353497eec8974d596e4beb19b0/jamiezigelbaum/Olympus"
---

# Olympus 2.0

**Your machine, your memory. Keep your private things private.**

Olympus 2.0 is a local-first memory engine and OpenClaw/MCP plugin that keeps your email, files, notes, and messages on your own computer and enforces per-item privacy gates across every AI app you connect. Runs on macOS (13+) and Linux (Ubuntu 24.04 LTS and Omarchy). Free and open source under the MIT License.

[Quickstart](https://github.com/jamiezigelbaum/Olympus/blob/HEAD/docs/QUICKSTART.md) · [Upgrade from 1.x](https://github.com/jamiezigelbaum/Olympus/blob/HEAD/docs/UPGRADE_V1_TO_V2.md) · [How Privacy Works](#privacy-and-security-model) · [Supported Sources](#supported-sources) · [AI Surfaces](#ai-surfaces-and-tools) · [CLI Reference](#command-reference) · [Changelog](https://github.com/jamiezigelbaum/Olympus/blob/HEAD/CHANGELOG.md)

---

## What Olympus 2.0 does

Frontier AI models are capable, but handing them raw access to every mailbox, chat, and document puts your whole life in third-party clouds. Olympus runs a local engine on your own computer that indexes your chosen sources into a single SQLite store and gates what each AI app can list, search, read, or synthesize.
