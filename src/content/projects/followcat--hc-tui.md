---
repo: "followcat/hc-tui"
name: "hc-tui"
description: "A terminal UI for herdr-core (hc): sidebar with live agent status, tabs, splits, herdr-style keys, local or over SSH. Unofficial."
readmeQualityOk: true
url: "https://github.com/followcat/hc-tui"
homepage: "https://followcat.github.io/hc-tui/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai-agents", "coding-agents", "herdr", "ratatui", "rust", "ssh", "terminal", "terminal-ui", "tui"]
stars: 59
forks: 11
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 6
recentReleases: 10
createdAt: "2026-11-04T06:58:30Z"
lastCommitAt: "2026-12-09T16:57:02Z"
lastReleaseAt: "2026-11-16T00:52:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 44
maintainers: ["followcat", "jaycverg", "klemengit"]
openGraphImageUrl: "https://opengraph.githubassets.com/f27f5068bfebff20fe9859f8420dac94866f3a83332329508735b6440dc41df2/followcat/hc-tui"
---

# hc-tui

An unofficial terminal UI for [herdr-core](https://github.com/herdrdev/herdr-core) (`hc`). Use it if you work in a
terminal or on a machine with no desktop, and want the Herdr TUI on top of `hc`.

## Features

- A sidebar of spaces and agents. Each agent shows whether it's working, blocked, done, waiting or idle. Machines added
  with `hc machine add` appear there too.
- Tabs, split panes and zoom. `Ctrl+G` locks the keyboard, so every key goes to the program.
- Select text with the mouse and it's copied when you let go. This uses OSC 52, so your terminal has to allow it.
- Your Herdr key bindings, theme and other settings carry over from your existing Herdr config.
- Spaces and tabs come from the same `herdr-app` document the desktop app uses.
- Works locally or over plain SSH. Your terminals stay on the server when you detach.
- Over SSH, `Ctrl+V` pastes an image from your local clipboard into the agent's machine. `Ctrl+Shift+V` stays the
  text paste.
- Layered popups with a dimmed backdrop and shadow: settings, key help, menus, Peek and floating terminals.
