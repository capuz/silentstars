---
repo: "xevrion/kennel"
name: "kennel"
description: "Every coding agent, one window: Claude Code, Codex and 30 more agent CLIs as native tabs that come back after a restart, with undo for what an agent did"
readmeQualityOk: true
url: "https://github.com/xevrion/kennel"
homepage: "https://getkennel.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "desktop-app", "gpui", "linux", "macos", "rust", "session-manager"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-16T12:12:42Z"
lastCommitAt: "2026-11-30T14:06:05Z"
lastReleaseAt: "2026-11-28T11:48:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 71
undervaluedScore: 51
maintainers: ["xevrion"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1422116107/d36f6f1c-4038-496c-87d8-7ea9e306cada"
fundingLinks: ["GITHUB:https://github.com/xevrion", "KO_FI:https://ko-fi.com/xevrion"]
discussionCount: 0
---

kennel runs the real <code>claude</code>, <code>codex</code>, your shell or any other agent CLI
  in a sidebar of named tabs, on Linux, macOS and Windows. Quit, crash or reboot, and every tab
  comes back on its exact session. It reads the sessions already on your disk, so it knows what
  each agent did, with no hooks.

## Install

```sh
curl -fsSL https://getkennel.dev/install.sh | sh    # Linux and macOS
irm https://getkennel.dev/install.ps1 | iex         # Windows, in PowerShell
```

Or with a package manager:

```sh
brew install --cask xevrion/tap/kennel              # macOS
brew install --formula xevrion/tap/kennel           # Linux (x86_64)
nix run github:xevrion/kennel                       # NixOS (x86_64, flakes on)
scoop bucket add xevrion https://github.com/xevrion/scoop-bucket
scoop install xevrion/kennel                        # Windows, after adding the bucket
```
