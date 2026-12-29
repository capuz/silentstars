---
repo: "vitali87/croft"
name: "croft"
description: "VSCode-style TUI written in Rust"
readmeQualityOk: true
url: "https://github.com/vitali87/croft"
homepage: "https://croft.software"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["android", "ghostty", "ide", "iterm2", "linux", "macos", "rust", "vscode", "tui"]
stars: 172
forks: 18
openIssues: 2
closedIssues: 1160
watchers: 2
contributors: 10
recentReleases: 6
createdAt: "2026-07-28T13:54:14Z"
lastCommitAt: "2026-12-29T05:32:13Z"
lastReleaseAt: "2026-12-05T00:03:15Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 100
undervaluedScore: 36
maintainers: ["claude", "vitali87", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a2a5ece41b735d1b8b3b505b1a6ebb114e17b99bcbaffb3e6264487f52de4e2/vitali87/croft"
fundingLinks: ["GITHUB:https://github.com/vitali87", "PATREON:https://patreon.com/vitali87", "BUY_ME_A_COFFEE:https://buymeacoffee.com/vitali87"]
discussionCount: 2
---

# croft

A VS Code style three pane workspace that runs entirely inside your terminal. Written in Rust, shipped as a single static binary. The goal is a complete VS Code replacement: everything VS Code does, without leaving the TUI.

## Tenets

The non-negotiables behind every decision in croft:

1. **croft starts in milliseconds. No exceptions.**
2. **Speed is a must.**
3. **Low latency is non-negotiable.**
4. **Local and remote parity always binds.**
5. **The gap between terminal and GUI stays minimal.**
6. **Everything has a shortcut.**
7. **Correctness beats workarounds.**
8. **One binary for the core; extensions arrive in one click.**

See **[TENETS.md](https://github.com/vitali87/croft/blob/HEAD/docs/TENETS.md)** for what each one means in practice.

## Layout

An Explorer sidebar, a code editor, and a panel with the terminal, in the VS Code arrangement, with an activity bar that switches the sidebar between Explorer, Search, Source Control, Remote (SSH), Run and Debug, Extensions, and Testing.
