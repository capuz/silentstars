---
repo: "marvinvr/mmux"
name: "mmux"
description: "Persistent terminals for your AI coding agents — a terminal multiplexer in a single Rust binary"
readmeQualityOk: true
url: "https://github.com/marvinvr/mmux"
homepage: "https://mmux.org"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [62, 28]
stars: 6
forks: 3
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-06-19T20:28:25Z"
lastCommitAt: "2026-12-19T09:30:09Z"
lastReleaseAt: "2026-06-26T08:06:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 57
maintainers: ["marvinvr", "nod0n", "yvokeller"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5c9f063d8b4c55f72ab2ae1ccf659343dd1b4392112b49f696562d9b158c408/marvinvr/mmux"
---

# mmux

**Persistent terminals for your AI coding agents**

**[mmux.org](https://mmux.org)**

A terminal multiplexer in a single Rust binary. Type `mmux` in a project and you
get a TUI: a left sidebar of **Agents** (Claude, Codex, … you spawn on demand), **Terminals**,
and **Processes** (dev servers, scripts you start/stop and watch), a main pane showing the
focused program, and a built-in **git panel** on the right.

The whole thing runs inside an invisible, per-directory **tmux session**, so:

- there is exactly **one** mmux per directory, and
- it keeps running after you close the terminal or drop SSH — run `mmux` again, or `mmux attach`
  from anywhere, to rejoin.

Even after you **quit** (or a crash, or a restart-to-update), reopening a directory **restores your
session** — Claude/Codex/Pi/Grok agents resume their conversation (or start a new one if they
were closed before the first message) and terminals reopen where you left them.
