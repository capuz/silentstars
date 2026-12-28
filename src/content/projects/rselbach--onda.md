---
repo: "rselbach/onda"
name: "onda"
description: "Speed-to-text tool"
readmeQualityOk: true
url: "https://github.com/rselbach/onda"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 7
forks: 0
openIssues: 0
closedIssues: 46
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-31T17:08:12Z"
lastCommitAt: "2026-12-28T13:35:45Z"
lastReleaseAt: "2026-11-13T00:30:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 61
maintainers: ["rselbach"]
openGraphImageUrl: "https://opengraph.githubassets.com/df293cfdbcb7a35bbc5724dbb41bccec2830628b4e80ba52ed709b72f9c09b02/rselbach/onda"
---

# Onda

Onda dictates into the active app on macOS and Linux.

The [Blood desktop](https://github.com/rselbach/onda/blob/HEAD/desktop/main.blood) owns the windows and rendering.
The [shared Blood core](https://github.com/rselbach/onda/blob/HEAD/crates/onda-domain/blood) handles shortcut gestures,
session decisions, transcript processing, provider requests, settings defaults,
history retention, model selection and progress. The Rust host passes snapshots
and borrowed buffers through a C ABI. It runs the audio and inference workers,
performs network and disk I/O, and applies the actions Blood returns.
AppKit and GTK handle platform services such as the tray, permissions and
secure input.

Install [Blood 0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25)
and put `blood` on PATH for all builds, including Cargo and the CLI.
For Linux, follow the [Linux build instructions](https://github.com/rselbach/onda/blob/HEAD/shell/linux/README.md#build).
The steps below are for macOS.
