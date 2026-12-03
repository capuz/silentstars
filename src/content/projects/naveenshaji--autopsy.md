---
repo: "naveenshaji/autopsy"
name: "autopsy"
description: "Local-first memory layer, CLI, and MCP bridge for coding agents"
readmeQualityOk: true
url: "https://github.com/naveenshaji/autopsy"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T09:49:32Z"
lastCommitAt: "2026-12-03T02:53:16Z"
lastReleaseAt: "2026-06-01T18:03:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["naveenshaji"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c71324c6656a5be0a63341e4d0a88d3611ddd8d2db3be00143487118af169c8/naveenshaji/autopsy"
---

# Autopsy Memory

Local graph memory for coding agents.

Autopsy gives Codex, Claude Code, Gemini CLI, OpenCode, Cursor, GitHub Copilot,
and Windsurf a shared memory layer that survives across sessions and repos.

It is built for agent work with history:

- what was decided,
- what failed,
- what superseded what,
- which procedure is current,
- what context should be recalled before touching this repo again.

Everything runs locally by default: graph storage, activity snapshots, settings,
embeddings, reranking, and, on macOS, the menu bar companion. No hosted memory
account. No required API keys.

Autopsy runs on macOS and Linux. On macOS, a quiet menu bar app shows recent
writes, recent consults, agent instruction status, and updates.

## Quickstart

### macOS

Requirements:

- macOS 14 Sonoma or newer on Apple Silicon.
- Homebrew.

Install:

```bash
brew tap naveenshaji/autopsy
brew install autopsy-memory
autopsy install
```

### Linux

Requirements:

- x86_64 or arm64 Linux with glibc 2.39 or newer (Ubuntu 24.04+, Debian 13+,
  Fedora 40+).
- Python 3.12, 3.13 or 3.14 with the `venv` module.

Install:
