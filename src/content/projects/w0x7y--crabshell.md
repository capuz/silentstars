---
repo: "w0x7y/crabshell"
name: "crabshell"
description: "A full Rust replacement for Quickshell, where your whole shell is a Rust crate"
readmeQualityOk: true
url: "https://github.com/w0x7y/crabshell"
homepage: "https://w0x7y.dev/crabshell/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 19
forks: 0
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-11T08:29:18Z"
lastCommitAt: "2026-12-21T14:40:28Z"
lastReleaseAt: "2026-12-06T03:18:58Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 93
undervaluedScore: 50
maintainers: ["w0x7y"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ec8d6a24a16f6cfaee3fe80d925b306af90ece06907fe5ab958eb475cacd5f9/w0x7y/crabshell"
---

# crabshell

a rust replacement for quickshell for sway, hyprland, niri and other wlroots compositors. your whole desktop shell is a rust crate. see the [docs overview](https://w0x7y.dev/crabshell/docs/).

in the [phase 0 benchmark](https://github.com/w0x7y/crabshell/blob/v0.16.3/spike/RESULTS.md#quickshell-baseline), the crabshell spike used 13.2 MiB of ram and quickshell 0.3.2 used 125.2 MiB for the same static text bar. in [crabshell 0.16 measurements](https://github.com/w0x7y/crabshell/blob/HEAD/docs/design.md#performance-targets), the sway bar with workspaces, tray, volume and clock used 23.4 MiB and woke only for its minute clock. the counter example drew its first frame in 12.9 ms.

### ai disclosure

ai agents write the code, tests and most of the docs. other agents review each step against [docs/design.md](https://github.com/w0x7y/crabshell/blob/HEAD/docs/design.md). a person sets the direction, makes the design calls, reads the reviews and checks the results on a real desktop.
