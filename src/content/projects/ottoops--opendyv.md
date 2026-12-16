---
repo: "OttoOps/opendyv"
name: "opendyv"
description: "Cross-platform native Rust client for OpenAI Skydive (Linux Wayland/X11, Windows, macOS)"
readmeQualityOk: true
url: "https://github.com/OttoOps/opendyv"
homepage: "https://ottoops.com/opendyv/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 16
forks: 2
openIssues: 3
closedIssues: 40
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-14T23:18:07Z"
lastCommitAt: "2026-12-16T01:55:36Z"
lastReleaseAt: "2026-12-15T16:55:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 57
maintainers: ["potto007", "ottoops-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/51e218d2153262c9e76e9b4dd8b4e34790f2d54d43800cf322e56595814f442b/OttoOps/opendyv"
---

# 

opendyv is a native Rust client for OpenAI Skydive on Linux (Wayland and X11),
Windows and macOS. It streams your screen to a Skydive session as H.264 over
WebRTC, receives the session's commands over its DataChannel, and turns its
desktop commands into real pointer and keyboard input. With `--dry-run` it
logs pointer and keyboard commands instead of injecting them.

The Skydive wire protocol was reverse-engineered from the macOS-only
`Skydive.app` (`com.openai.sky.dive`) with [REA](https://github.com/morluto/rea),
and [docs/protocol.md](https://github.com/OttoOps/opendyv/blob/HEAD/docs/protocol.md) has the extracted specification.

Status: early prototype (`0.x`), so CLI flags and crate APIs may still change.
Linux is the development target; the [roadmap](#roadmap) shows where it
stands.

Documentation: https://ottoops.com/opendyv/

## Install

On Linux x86_64, open the [latest release](https://github.com/OttoOps/opendyv/releases/latest).
Download `SHA256SUMS` and one Linux asset into an empty directory, then
[verify the download](https://ottoops.com/opendyv/getting-started.html#install-a-release).
