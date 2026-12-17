---
repo: "OttoOps/opendyv"
name: "opendyv"
description: "Cross-platform native Rust client for OpenAI Skydive (Linux Wayland/X11, Windows, macOS)"
readmeQualityOk: true
url: "https://github.com/OttoOps/opendyv"
homepage: "https://ottoops.com/opendyv/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 27
forks: 4
openIssues: 17
closedIssues: 72
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-12-14T23:18:07Z"
lastCommitAt: "2026-12-17T23:00:20Z"
lastReleaseAt: "2026-12-15T16:55:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 50
maintainers: ["potto007", "ottoops-release-bot[bot]", "emptygpt"]
openGraphImageUrl: "https://opengraph.githubassets.com/d568055fd3a005bfec8d282397aab57a953ec829457967af874deef08f5e9ee7/OttoOps/opendyv"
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
CI covers Linux and Windows x64. See the [roadmap](#roadmap) for platform
coverage and remaining desktop checks.

Documentation: https://ottoops.com/opendyv/

[Code signing policy](https://ottoops.com/opendyv/code-signing.html) · [Privacy policy](https://ottoops.com/opendyv/privacy.html)
