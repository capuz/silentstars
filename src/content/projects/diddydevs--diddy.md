---
repo: "DiddyDevs/diddy"
name: "diddy"
description: "The fastest Matrix chat client (WIP)"
readmeQualityOk: true
url: "https://github.com/DiddyDevs/diddy"
homepage: "https://diddy.zip"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 10
forks: 1
openIssues: 3
closedIssues: 445
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-12-09T14:25:06Z"
lastCommitAt: "2026-12-26T23:42:41Z"
lastReleaseAt: "2026-12-17T18:54:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["Lndr2501", "luis-7654", "DrGablonski"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba4862b54709d949fb05b13a2cd07f8be7340559c5592aa88156152bd9afc1ac/DiddyDevs/diddy"
---

# Diddy

A Matrix client in pure Rust, built with [GPUI](https://www.gpui.rs).

Linux · macOS · Windows · iPhone and iPad · Browser

A rewrite of [the previous Diddy client](https://github.com/Lndr2501/diddy), without Cinny, web views or Electron/Tauri.
The UI is plain [GPUI](https://github.com/zed-industries/gpui) with our own components, the protocol is [matrix-rust-sdk](https://github.com/matrix-org/matrix-rust-sdk).
Every platform runs the same app; narrow windows and phones get a layout of their own.

## Build

```sh
cargo run --release
```

System packages:

- **Linux**: the packages in [`.github/actions/linux-deps`](https://github.com/DiddyDevs/diddy/blob/HEAD/.github/actions/linux-deps/action.yml) (what CI installs), including clang 21 or newer for libwebrtc with `CC=clang-21 CXX=clang++-21`
- **macOS**: Xcode
- **Windows**: Visual Studio Build Tools with "Desktop development with C++"

| Environment variable | Effect |
|---|---|
| `DIDDY_LOG` | Log filter, e.g. `debug,matrix_sdk=info` |
| `DIDDY_PROFILE_DIR` | Use this directory instead of the system data directory |
| `DIDDY_NO_UPDATE_CHECK` | `1` disables the check for new releases |
