---
repo: "daoleno/mewla"
name: "mewla"
description: "Mewla: an AI orchestrator for everything you need done. Run Claude Code, Codex and other agents on your own computer from your phone."
readmeQualityOk: true
url: "https://github.com/daoleno/mewla"
homepage: "https://mewla.ai/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 26]
topics: ["claude-code", "codex", "ai-agents", "android", "coding-agents", "ios", "self-hosted", "terminal", "agent-orchestration", "ai-orchestrator"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-02T07:16:20Z"
lastCommitAt: "2026-12-16T16:19:31Z"
lastReleaseAt: "2026-08-05T21:16:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 57
maintainers: ["daoleno", "nazhenhuiyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a9aaae208899c7e417d75362bfe1ae4ee730b3f0ca3440c149eafde2cf87efb/daoleno/mewla"
---

An AI orchestrator for everything you need done.

Tell Brain the goal from your phone. It splits the work across the agent CLIs
you already use (Claude Code, Codex, Grok, Pi, OpenCode, Antigravity), each in a
real terminal on your own computer, checks the results, and calls you only when
it needs you. Open source, self-hosted, in beta.

[Homepage](https://mewla.ai/) · [Docs](https://mewla.ai/docs/) · [Releases](https://github.com/daoleno/mewla/releases)

## Install

You need a computer that stays on, with an agent like Claude Code or Codex
signed in.

| Computer | Do this |
| --- | --- |
| Mac (Apple Silicon) | [Download Mewla for Mac](https://github.com/daoleno/mewla/releases/latest/download/Mewla-macos-arm64.dmg), drag it into Applications, open it |
| macOS, Linux, WSL2 | `curl -fsSL https://mewla.ai/install.sh \| sh`, then `mewla` |
| Windows x64 (beta) | `irm https://mewla.ai/install.ps1 \| iex` in PowerShell, then `mewla` |

`mewla` asks how your phone should reach this computer: pick 1 and sign in
with GitHub to reach it from anywhere. It then shows a QR code.
