---
repo: "AidALL/ghost-alice"
name: "ghost-alice"
description: "Ghost-ALICE OS: agent governance for intent, scope, evidence, and runtime state"
readmeQualityOk: true
url: "https://github.com/AidALL/ghost-alice"
homepage: "https://aidall.github.io/ghost-alice/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-governance", "agent-runtime", "claude", "claude-code", "codex"]
stars: 16
forks: 4
openIssues: 4
closedIssues: 21
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-06-06T11:45:58Z"
lastCommitAt: "2026-12-26T10:29:52Z"
lastReleaseAt: "2026-10-01T19:28:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["garlicvread"]
openGraphImageUrl: "https://opengraph.githubassets.com/528fed45db0b0797b2d285c8d71ab33cfea796d600465c640d30ceea5f646c38/AidALL/ghost-alice"
---

# Ghost-ALICE OS

[🇺🇸 English](https://github.com/AidALL/ghost-alice/blob/HEAD/README.md) | [🇰🇷 한국어](https://github.com/AidALL/ghost-alice/blob/HEAD/README_ko.md)

Ghost-ALICE lets you review which commands Claude Code and Codex ran and which files they used.

## Quick Start

Ghost-ALICE saves the text of the prompts and replies it receives from the app on your computer. These records remain after you [uninstall Ghost-ALICE](https://github.com/AidALL/ghost-alice/blob/HEAD/docs/getting-started/uninstall.md).

Save your work. Open PowerShell or Terminal outside Claude Code and Codex. Copy the command for your system, paste it and press Enter. You can start in any folder.

Install [Git](https://git-scm.com/downloads) first. Windows also requires [PowerShell 7.6 or later](https://learn.microsoft.com/powershell/scripting/install/installing-powershell-on-windows).

### Windows · PowerShell

```text
if (Test-Path "$HOME/.ghost-alice/bin/ghost-alice.cmd" -PathType Leaf) { & "$HOME/.ghost-alice/bin/ghost-alice.cmd" update } else { git clone https://github.com/AidALL/ghost-alice.git "$HOME/ghost-alice"; if ($?) { & "$HOME/ghost-alice/install.cmd" } }
```
