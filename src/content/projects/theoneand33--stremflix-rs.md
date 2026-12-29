---
repo: "theoneand33/stremflix-rs"
name: "stremflix-rs"
description: "A Rust desktop client for Stremio addons. With Stremio account sync"
readmeQualityOk: true
url: "https://github.com/theoneand33/stremflix-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 192
forks: 11
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-01T02:20:53Z"
lastCommitAt: "2026-12-29T22:49:59Z"
lastReleaseAt: "2026-11-03T00:11:09Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 33
maintainers: ["theoneand33"]
openGraphImageUrl: "https://opengraph.githubassets.com/73d2c2eeab7733b97854e43b7eb81f726495b7ea518f3d792113f07cd9d77672/theoneand33/stremflix-rs"
---

# Stremflix-rs

A Rust desktop client for [Stremio addons](https://github.com/Stremio/stremio-addon-sdk/blob/master/docs/protocol.md). Install addons by manifest URL, browse and search their catalogs, and play their HTTP and torrent streams or local video files. Playback progress is saved in SQLite.

The client ships with no content sources; you install every addon yourself. Design: [ARCHITECTURE.md](https://github.com/theoneand33/stremflix-rs/blob/HEAD/ARCHITECTURE.md) (egui, libmpv, librqbit). Planned work: [TODO.md](https://github.com/theoneand33/stremflix-rs/blob/HEAD/TODO.md).

## Install

Download a build from GitHub Releases (`stremflix-rs-<tag>-<target>`, or `stremflix-rs-setup.exe`):

| Target | Archive |
|---|---|
| `linux-x86_64`, `linux-arm64` | `.AppImage` (bundles libmpv), `.tar.gz` (needs system libmpv) |
| `macos-arm64`, `macos-x86_64` | `.tar.gz` with `Stremflix-rs.app` |
| `windows-x86_64` | `stremflix-rs-setup.exe` (installer), `.zip` (portable); both include `libmpv-2.dll` |
