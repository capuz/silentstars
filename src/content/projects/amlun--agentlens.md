---
repo: "amlun/agentlens"
name: "agentlens"
description: "AgentLens is a macOS session viewer built with Go and MyGo for Codex, Claude Code, and Cursor sessions."
readmeQualityOk: true
url: "https://github.com/amlun/agentlens"
homepage: "https://agentlens.amlun.com"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["agent", "claude-code", "codex", "explorer", "macapp", "macos", "tools"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-29T05:18:43Z"
lastCommitAt: "2026-12-18T05:42:01Z"
lastReleaseAt: "2026-12-11T06:35:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 68
maintainers: ["amlun", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/60d9d697933083a54a452ab9ef549521a852e84349a369576311196ac0c303f0/amlun/agentlens"
---

AgentLens is a macOS session viewer built with Go and [MyGo](https://github.com/egoist/mygo) for Codex, Claude Code, and Cursor sessions. Requires macOS 13 or later.

By default it reads `~/.codex/sessions`, `~/.claude/projects`, and `~/.cursor/projects`. The Claude Code directory can be set with `CLAUDE_CONFIG_DIR`. Cursor logs only contain tool requests, so execution results show as unknown; see [log formats](https://github.com/amlun/agentlens/blob/HEAD/docs/log-formats.en.md).

## Download

Installers are on [Releases](https://github.com/amlun/agentlens/releases). For building from source, see [Build from source](#build-from-source).
