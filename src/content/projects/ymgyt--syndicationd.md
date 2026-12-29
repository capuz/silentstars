---
repo: "ymgyt/syndicationd"
name: "syndicationd"
description: "A TUI Feed Viewer"
readmeQualityOk: true
url: "https://github.com/ymgyt/syndicationd"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["tui", "rss", "ratatui"]
stars: 157
forks: 3
openIssues: 15
closedIssues: 49
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-01-01T22:38:00Z"
lastCommitAt: "2026-12-29T22:51:55Z"
lastReleaseAt: "2024-03-17T08:16:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 41
maintainers: ["ymgyt", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/737900907/0f7b9bae-2dbe-43d2-87d4-74cbd15a3aa9"
discussionCount: 2
---

# Syndicationd

Syndicationd is a TUI feed viewer, based on [feed-rs](https://github.com/feed-rs/feed-rs) and [ratatui](https://github.com/ratatui-org/ratatui).
It also provides a CLI and an MCP server.

* Vim/Helix-like [keybindings][keymap]
* Custom [timelines][timeline] with [CEL](https://cel.dev/) filters
* Built-in article reader
* Background polling with per-feed intervals

[timeline]: https://github.com/ymgyt/syndicationd/blob/main/docs/mdbook/src/data-model.md#timeline

## Installation

Install from crates.io:

```sh
cargo install synd --version 0.4.0 --locked
```

### nix

```sh
nix profile add github:ymgyt/syndicationd/v0.4.0#synd
```

### homebrew

```sh
brew install ymgyt/syndicationd/synd
```

### shell

```sh
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/ymgyt/syndicationd/releases/download/v0.4.0/synd-installer.sh | sh
```

### npm

```sh
npm install @syndicationd/synd@0.4.0
```

### powershell

```sh
powershell -ExecutionPolicy Bypass -c "irm https://github.com/ymgyt/syndicationd/releases/download/v0.4.0/synd-installer.ps1 | iex"
```

### docker

```sh
docker run --rm -it ghcr.io/ymgyt/synd:0.4.0
```
