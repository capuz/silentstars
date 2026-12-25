---
repo: "Joshuapavan/Scripture-Pod"
name: "Scripture-Pod"
description: "Scripture Pod is a Bible and lyrics projection tool for churches. A control panel sends verses, lyrics and lower thirds to an output window or to OBS. It is a desktop app built with Tauri (Rust plus the system web view)"
readmeQualityOk: true
url: "https://github.com/Joshuapavan/Scripture-Pod"
homepage: "https://scripture-pod.vercel.app/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [63]
topics: ["bible", "bible-verse", "church", "church-ministry", "church-software", "church-tech", "churchtools", "livestreaming", "lower-thirds"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-04-28T11:05:41Z"
lastCommitAt: "2026-12-25T03:56:42Z"
lastReleaseAt: "2026-10-23T13:29:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 69
maintainers: ["Joshuapavan"]
openGraphImageUrl: "https://opengraph.githubassets.com/d874f74576200357d30202a02950b9a836229baaf393748d15354b891b982b48/Joshuapavan/Scripture-Pod"
discussionCount: 0
---

# Scripture Pod

Scripture Pod is a Bible and lyrics projection tool for churches. A control panel
sends verses, lyrics and lower thirds to an output window or to OBS. It is a
desktop app built with [Tauri](https://tauri.app) (Rust plus the system web view).
macOS, Windows and Linux are supported; the app is not built for Android or iOS, but has remote control options within the same network.

## Demo

[Watch the demo as a video (MP4, 70 seconds)](https://github.com/Joshuapavan/Scripture-Pod/blob/HEAD/docs/media/scripture-pod-demo.mp4)

## Screenshots

**Bible.** Up to three versions side by side, with Preview and Program monitors on the right.

**Lyrics.** Slides as cards, a grid or grouped, with arrangement chips.

**Overlays.** Name and role lower thirds with 140+ designs.

## Requirements

- [Rust](https://rustup.rs) (stable)
- Node.js 18 or newer and npm
- To package installers: the Tauri CLI, `cargo install tauri-cli --version "^2" --locked`
- Linux only: `libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf libxdo-dev`

## Run it

```bash
npm install
npm start
```

`npm start` runs the app from the project folder, so edits to `src/` show after a reload.
