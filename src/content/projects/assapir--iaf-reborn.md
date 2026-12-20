---
repo: "assapir/iaf-reborn"
name: "iaf-reborn"
description: "Two flight sims on one open-source engine (Godot 4 + Rust), for Linux, macOS and Windows: a re-implementation of Jane's IAF (1998) that runs on your own game data, and Modern IAF, a present-day Israeli Air Force sim built on open data"
readmeQualityOk: true
url: "https://github.com/assapir/iaf-reborn"
homepage: "https://moderniaf.fly/"
language: "Rust"
languages: ["Rust", "GDScript"]
languagePcts: [44, 40]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-30T11:59:38Z"
lastCommitAt: "2026-12-20T09:39:30Z"
lastReleaseAt: "2026-12-14T03:24:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["assapir", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/50e69b72e1f553f11f36a7623999180b287f9d7aa2c811ffbbb41baa32a5b7a7/assapir/iaf-reborn"
---

# Jane's IAF reborn and Modern IAF

Two flight sims on one open-source engine (Godot 4 and Rust), for Linux, macOS and Windows. Each has its own folder,
its own README and its own setup.

**Download and play:** the [nightly pre-release](https://github.com/assapir/iaf-reborn/releases/tag/nightly) has
both games for Linux, macOS (Apple silicon) and Windows, built each day that `main` changed. Unpack it and start the
game: its setup wizard builds the data with the GDAL and curl it carries. The programs are unsigned: on macOS right-click the app and choose Open (or
`xattr -dr com.apple.quarantine "/Applications/Modern IAF.app"`); on Windows choose More info, then Run anyway.
On start, the game offers each newer nightly and the setup steps a new version changed (a dialog with Update / Later;
the setting "Updates on start" chooses Ask, Always download or Never).
It draws with Vulkan, Direct3D 12 or Metal. Tested on Windows 11 Pro (Core i5-6600K, 16 GB, GeForce GTX 1070),
Arch Linux (a laptop with Intel Iris Xe graphics) and macOS on an Apple M4 Pro (48 GB):
[Tested on](https://github.com/assapir/iaf-reborn/blob/HEAD/docs/release.md#tested-on).
