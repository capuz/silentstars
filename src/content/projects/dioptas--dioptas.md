---
repo: "Dioptas/Dioptas"
name: "Dioptas"
description: "Desktop application for calibration, integration and exploration of 2D X-ray diffraction images."
readmeQualityOk: true
url: "https://github.com/Dioptas/Dioptas"
homepage: "https://dioptas.readthedocs.io/"
language: "Rust"
languages: ["Rust", "JavaScript", "TypeScript"]
languagePcts: [42, 27, 27]
topics: ["x-ray", "diffraction-analysis", "diffraction", "gui", "python", "synchrotron"]
stars: 73
forks: 41
openIssues: 2
closedIssues: 118
watchers: 9
contributors: 17
recentReleases: 0
createdAt: "2015-01-15T18:16:12Z"
lastCommitAt: "2026-12-02T08:45:46Z"
lastReleaseAt: "2023-04-24T16:01:21Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 56
maintainers: ["CPrescher"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b0998646e109234eae2a56a3a100b8a3d9f885f5b5fd0a70bff70c14be8b7ff/Dioptas/Dioptas"
---

# Dioptas

Dioptas is a desktop application for calibration, masking, integration and
exploration of powder X-ray diffraction images, with phase references, pattern
overlays, Batch processing and linked scan maps.

Development on `develop` uses **Rust, React and Tauri**. Scientific processing
runs in Rust/Dioptrin over a Tauri-owned stdio connection; the default desktop
runtime needs no Python installation.

## Installation

**Native installers are the recommended installation route for the Rust
desktop.** Choose the macOS DMG for Apple Silicon or Intel, the Windows x64
setup executable, or a Linux x64 Debian package or AppImage. See the
[installation guide](https://github.com/Dioptas/Dioptas/blob/HEAD/manual/src/content/docs/getting-started/installation.md) for requirements and steps.
