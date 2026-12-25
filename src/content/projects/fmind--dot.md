---
repo: "fmind/dot"
name: "dot"
description: "Personal dotfiles for AI-driven, CLI-first development on Linux and macOS."
readmeQualityOk: true
url: "https://github.com/fmind/dot"
homepage: "https://www.fmind.dev"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["ai-agents", "chezmoi", "dotfiles", "mise", "neovim", "go"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 28
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-04-05T17:20:19Z"
lastCommitAt: "2026-12-25T10:24:53Z"
lastReleaseAt: "2026-07-14T16:04:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 57
maintainers: ["fmind"]
openGraphImageUrl: "https://opengraph.githubassets.com/78e784bfaeb9b61285e2ca65a72d3a6e8fd307cb8e39d762bfd1ab0317a63f20/fmind/dot"
fundingLinks: ["CUSTOM:https://donate.stripe.com/4gw8xT9oVbCc98s7ss"]
---

# Dot

Personal dotfiles for **AI-driven, CLI-first development** on Linux and macOS.

Managed with [chezmoi](https://www.chezmoi.io/) and [mise](https://mise.jdx.dev/) so you can rebuild a consistent workstation from one declarative repo.

```mermaid
mindmap
  root((dot))
    Terminal
      Ghostty
      Zellij
      Fish
    Editor
      Neovim
      LazyVim
      fmind/theme
    Agents
      Antigravity
      Copilot
      Pi
      Skills
      Supagents
    Dev
      Python
      Go
    Core
      chezmoi
      mise
      dot
      git
```

## Features

- **Editor**: Neovim (LazyVim) styled consistently with [fmind/theme](https://github.com/fmind/theme).
- **Terminal**: Ghostty, Zellij, and Fish tuned for keyboard speed and ultrawide layouts.
- **Agents**: **Antigravity** (`agy`), **Copilot** (`copilot`), and **Pi** (`pi`) share one persona, [skill catalog](https://github.com/fmind/dot/blob/HEAD/skills/), and reviewer suite.
- **Automation**: `dot` handles health checks, multi-repo sync, provider logins, trust, privacy scans, and context budgets.
- **Development**: Python (`uv`, Ruff, `ty`) and Go (`golangci-lint`) plus cloud CLIs, while projects pin their own stack tools.
