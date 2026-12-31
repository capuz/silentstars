---
repo: "Jordan-Haidee/zeedle"
name: "zeedle"
description: "A fast, native local music player and a hands-on, non-exhaustive benchmark of six popular Rust GUI stacks: Slint, CPUI, GPUI, Qt, Rune and NSH."
readmeQualityOk: true
url: "https://github.com/Jordan-Haidee/zeedle"
language: "Rust"
languages: ["Rust"]
languagePcts: [68]
stars: 25
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2025-09-07T06:59:29Z"
lastCommitAt: "2026-12-30T11:05:29Z"
lastReleaseAt: "2026-12-30T08:24:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 67
maintainers: ["Jordan-Haidee"]
openGraphImageUrl: "https://opengraph.githubassets.com/a213e14373937f46c0d80da50c03ecec2e1c3e5bd0bdef3a09279aaa63bb59fc/Jordan-Haidee/zeedle"
---

# Zeedle

[中文](https://github.com/Jordan-Haidee/zeedle/blob/HEAD/README-zh.md)

Zeedle is a fast, native local music player for MP3, FLAC, WAV and Ogg files — and a hands-on, non-exhaustive benchmark of popular Rust GUI stacks, with the same player implemented in Slint, CPUI, GPUI, Qt, Rune and NSH. **Slint runs by default.** See the [measured startup, playback CPU/memory and rendering results](https://github.com/Jordan-Haidee/zeedle/blob/HEAD/BENCHMARKS.md).

## Start playing

Download a package from [Releases](https://github.com/Jordan-Haidee/Zeedle/releases) or build from source. In Slint, press **F4** to choose your music folder, **F1** to browse tracks and **Space** to play or pause. **F2** opens search and **F3** shows lyrics. Left and Right seek 15 seconds or jump between timed lines on the lyrics page.

## Run from source

Install Rust with rustup. The [toolchain file](https://github.com/Jordan-Haidee/zeedle/blob/HEAD/rust-toolchain.toml) selects the nightly compiler. See [Linux CI](https://github.com/Jordan-Haidee/zeedle/blob/HEAD/.github/workflows/ci.yml) for system packages. Run one command from the repository root.
