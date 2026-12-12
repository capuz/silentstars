---
repo: "polblancoo/tubetui"
name: "tubetui"
description: "YouTube and your local videos & music in the terminal (Rust + ratatui + mpv): tabs, video embedded in kitty, subscriptions, playlists, history with resume, downloads, SponsorBlock, chapters, comments, browser login."
readmeQualityOk: true
url: "https://github.com/polblancoo/tubetui"
homepage: "https://polblancoo.github.io/tubetui/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["kitty", "mpv", "ratatui", "rust", "terminal", "tui", "youtube", "yt-dlp", "sponsorblock"]
stars: 104
forks: 10
openIssues: 1
closedIssues: 27
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-09T23:19:56Z"
lastCommitAt: "2026-12-12T18:56:49Z"
lastReleaseAt: "2026-10-13T12:29:27Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 39
maintainers: ["polblancoo", "9M2PJU", "JTSoria1603"]
openGraphImageUrl: "https://opengraph.githubassets.com/82fff093887d86f4f9bc66a0aa6df9899e21b5e02eea2a9fb659c291fdd84d46/polblancoo/tubetui"
---

# tubetui

YouTube — and your own videos and music — in the terminal, written in Rust
with [ratatui](https://ratatui.rs). Videos play through [mpv](https://mpv.io):
in their own window by default (its tab shows the video's details and what to
watch next), or drawn **inside the app** in [kitty](https://sw.kovidgoyal.net/kitty/).
Every video opens in its own tab.

> Interface in English and Spanish (`Ctrl+y l` switches). Early but usable:
> feedback welcome.
>
> **Website and downloads:** https://polblancoo.github.io/tubetui/

## The menu

Six entries; each one's pages are **sub-tabs** above the list. `↑` `↓` choose
an entry, `←` `→` (or a click) switch sub-tabs, `Esc` goes back.

| Menu | Sub-tabs |
|---|---|
| **Home** | My recommendations · From what I watched · Discover |
| **Channels** | Subscriptions · My channels · Discover channels |
| **Search** | Search videos · Search channels |
| **Library** | Watch later · History · My playlists |
| **On this computer** | My videos · My music · Downloads |
| **Settings** | Settings · About |
