---
repo: "HiteshRohira/ReVLC"
name: "ReVLC"
description: "A modern, lightweight media player built on libVLC, working toward full VLC feature parity. Rust + Tauri + Svelte."
readmeQualityOk: true
url: "https://github.com/HiteshRohira/ReVLC"
homepage: "https://revlc.vercel.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["libvlc", "macos", "media-player", "rust", "svelte", "tauri", "vlc", "video-player", "windows"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-12T18:26:02Z"
lastCommitAt: "2026-12-05T19:41:15Z"
lastReleaseAt: "2026-10-21T17:22:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 61
maintainers: ["HiteshRohira", "surajkewat"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fb1c5698247dc6972bbeadf8f9cbc9cb2cd4f4fbc8d27e8624dad280401dd15/HiteshRohira/ReVLC"
---

# ReVLC

A modern, lightweight media player built on libVLC.

**[revlc.vercel.app](https://revlc.vercel.app)** · [Download the alpha](https://github.com/HiteshRohira/ReVLC/releases/tag/v0.2.16-alpha)

ReVLC aims for full VLC feature parity with a cleaner, faster UI. It is early:
see the [feature parity checklist](https://github.com/HiteshRohira/ReVLC/blob/HEAD/docs/parity.md) for what works today and
what's next.

Click any screenshot for the full size, or browse [docs/screenshots](https://github.com/HiteshRohira/ReVLC/blob/HEAD/docs/screenshots).

## Stack

- **Engine:** libVLC 3 (the same engine as VLC), loaded at runtime
- **Core:** Rust (player state, playlist, events)
- **UI:** Tauri 2 + Svelte 5, rendered by the system web view
- **Video:** libVLC draws into a native view placed under a transparent web
  view, so the HTML controls sit on top of hardware-decoded video

See [docs/plan.md](https://github.com/HiteshRohira/ReVLC/blob/HEAD/docs/plan.md) for the reasoning and milestones.
