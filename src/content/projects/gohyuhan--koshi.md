---
repo: "gohyuhan/koshi"
name: "koshi"
description: "One window, many terminals"
readmeQualityOk: true
url: "https://github.com/gohyuhan/koshi"
homepage: "https://koshi.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust-lang", "terminal", "tui", "multiplexer", "remote"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-07T14:32:26Z"
lastCommitAt: "2026-12-26T20:47:11Z"
lastReleaseAt: "2026-09-09T16:31:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 51
maintainers: ["gohyuhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/966a6bbe41770325e4d1a30777de10622e2864209372c0ae5c4075bdaae86124/gohyuhan/koshi"
fundingLinks: ["GITHUB:https://github.com/gohyuhan"]
---

# koshi

Koshi runs panes and tabs inside one terminal window. Each pane has its own
process, terminal screen, and scrollback.

## Requirements

- Linux, macOS, or Windows
- On Linux, glibc 2.34 or newer, such as Ubuntu 22.04 or Debian 12 and newer
- x86-64 or ARM64
- A terminal with true color and 256-color support
- Rust 1.96 to build from source

## Why Koshi?

Koshi keeps the core focused on terminal work. Panes, tabs, layouts,
keybindings, themes, and saved layouts are built in. App settings stay in
small KDL files, and shell commands can control a running session.

- **Your keybindings stay on your machine.** Your terminal reads your own
  `keybinding.kdl` and sends the session only the action: `<C-p> l` sends
  `core:new-pane-right`. Your shortcuts work the same on a session on another
  machine.
- **Each attached terminal keeps its own view.** Focus, active tab, zoom,
  scroll position, selection and lock mode belong to the terminal. Two people
  on one session never move each other's screen.
- **A session outlives its terminals.** Close the terminal, and the panes keep
  running. Reattach from this machine or another one.
