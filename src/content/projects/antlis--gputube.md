---
repo: "antlis/gputube"
name: "gputube"
description: "A native YouTube client built with GPUI and mpv — keyboard-first subscriptions, playlists, and a player that stays out of your way."
readmeQualityOk: true
url: "https://github.com/antlis/gputube"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["desktop-app", "gpui", "lightweight", "linux", "mpv", "nixos", "privacy", "rust", "vim-keybindings", "youtube"]
stars: 9
forks: 1
openIssues: 30
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-02T20:34:32Z"
lastCommitAt: "2026-12-17T10:25:26Z"
lastReleaseAt: "2026-10-03T17:55:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 80
undervaluedScore: 47
maintainers: ["antlis"]
openGraphImageUrl: "https://opengraph.githubassets.com/c029c41f26bdca81e1397583d3fca4d68f8f37115cba78f77e5c4eae406633ae/antlis/gputube"
---

# GPUTube

> **Alpha software.** It works day to day for its author, but it is young: expect rough edges, bugs
> and changes between versions (settings, shortcuts and files may change). Linux (X11 and Wayland)
> and Windows x86_64; macOS is not supported. Bug reports and feedback are welcome.

A configurable YouTube desktop client, written in Rust with
[GPUI](https://crates.io/crates/gpui) (the UI framework behind the Zed editor), with
[mpv](https://mpv.io) for playback and [yt-dlp](https://github.com/yt-dlp/yt-dlp) for data.

It is **keyboard-driven**: playback, lists, tabs, panes and column layout all have shortcuts;
`Tab` moves a visible focus ring through every button, row and switch (`Enter` presses it); and an
optional Vim mode adds Vimium-style [hint mode](https://github.com/antlis/gputube/blob/HEAD/docs/features.md#vim-mode) to click anything without the mouse.
