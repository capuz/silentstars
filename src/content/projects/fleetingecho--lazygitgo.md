---
repo: "FleetingEcho/lazygitGo"
name: "lazygitGo"
description: "A lightning-fast, lightweight native desktop app for Git and Jujutsu (jj), powered by MyGo and Lazygit. No Electron, no WebView. Available in English, 简体中文, 繁體中文, 한국어, 日本語, Español, and Français. ~20 MB download."
readmeQualityOk: true
url: "https://github.com/FleetingEcho/lazygitGo"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cross-platform", "golang", "lazygit", "linux", "macos", "mygo", "windows"]
stars: 86
forks: 11
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-05T05:26:53Z"
lastCommitAt: "2026-12-25T03:54:20Z"
lastReleaseAt: "2026-11-11T22:09:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["FleetingEcho"]
openGraphImageUrl: "https://opengraph.githubassets.com/91ee2378cdb48e0b09049d3afdc55669b5f37fb4a10ed5a5f874946a12d34a35/FleetingEcho/lazygitGo"
---

## What is lazygitGo?

A native desktop client for Git and [Jujutsu (jj)](https://github.com/jj-vcs/jj) that stays quick and light on very large repositories: it opens the Linux kernel (1.5 million commits) in 25 ms on macOS and about 120 ms on Windows, holding under 100 MB.

You get the commit graph, line-by-line staging, conflict resolution next to the diff and pull request review, with a code editor and terminal in the same window. It also opens repositories on an SSH host, in a Docker or Podman container, or inside WSL.

## lazygitGo and Lazygit

**[Lazygit](https://github.com/jesseduffield/lazygit) handles many of the core Git operations. lazygitGo builds a complete desktop client on top.** Lazygit is a popular terminal interface for Git; we compile its well-tested command code into the app as a Go library, so there is nothing extra to install.

**On top of Lazygit's operations**
