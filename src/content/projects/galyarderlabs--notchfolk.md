---
repo: "galyarderlabs/notchfolk"
name: "notchfolk"
description: "A little world in your desktop notch. Hover it and it springs open."
readmeQualityOk: true
url: "https://github.com/galyarderlabs/notchfolk"
homepage: "https://galyarderlabs.github.io/notchfolk/"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [56, 29]
topics: ["dynamic-island", "notch", "productivity", "rust", "linux", "gnome-shell-extension", "wayland", "ai-assistant", "voice-assistant", "ai-agents"]
stars: 10
forks: 5
openIssues: 1
closedIssues: 19
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-11-03T08:37:36Z"
lastCommitAt: "2026-12-28T12:14:54Z"
lastReleaseAt: "2026-11-07T12:59:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 68
maintainers: ["muhamadgalihsaputra", "niyatna-ai"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444019440/f57b4083-cffb-45ce-b3e9-5763c2af4b5d"
---

A little world in your desktop notch.
Hover it and it springs open: music, calls, timer, calendar, weather, and your AI agents through a built-in MCP server.

## Features

## Usage

Rest the pointer on the notch to open the island. Every gesture, shortcut
and page is in the [usage guide](https://github.com/galyarderlabs/notchfolk/blob/HEAD/docs/usage.md).

## Requirements

- **GNOME Shell 46 to 51** (Ubuntu 24.04 to 26.10, Fedora 40 to 45,
  Debian 13, …), on a 64-bit Intel or AMD PC (x86_64). Check with
  `gnome-shell --version`.
- `curl`, which most systems have (if not: `sudo apt install curl`). Install
  Notchfolk as yourself, not with `sudo`.
- For the Terminal page: `tmux` and GTK 4's VTE runtime
  (`sudo apt install tmux libvte-2.91-gtk4-0` on Ubuntu).
- For the voice assistant (optional): a microphone and
  one of Claude Code, Codex, Grok, Hermes, Oh My Pi, opencode, Mistral Vibe,
  Antigravity, or an OpenAI-compatible endpoint signed in (Codex and the npm
  install of Claude Code need Node.js 18 or newer); see
  [assistant guide](https://github.com/galyarderlabs/notchfolk/blob/HEAD/docs/assistant.md).
