---
repo: "miskibin/synkopa"
name: "synkopa"
description: "open-source DAW with an FL Studio workflow. Patterns, Channel Rack, piano roll, vocal tuning, and a CLI that AI agents can drive."
readmeQualityOk: true
url: "https://github.com/miskibin/synkopa"
homepage: "https://miskibin.github.io/synkopa/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [46, 45]
topics: ["daw", "vst3", "ai-agents", "audio", "beat-maker", "fl-studio", "lv2", "music-production", "rust", "tauri"]
stars: 348
forks: 28
openIssues: 13
closedIssues: 129
watchers: 4
contributors: 8
recentReleases: 10
createdAt: "2026-08-19T07:17:19Z"
lastCommitAt: "2026-12-16T13:45:44Z"
lastReleaseAt: "2026-12-12T11:11:14Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 31
maintainers: ["miskibin", "rebizu", "locusreprobi-dotcom"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1339229451/bb684466-6e0a-4f05-ab79-aa53c34772e9"
---

A free, open-source music studio with the FL Studio workflow, curated sounds<br>
  and tools that take the tedious parts off your hands, so you finish tracks.

  &nbsp;
  &nbsp;
  &nbsp;

  Not all features work in the browser yet. For the full experience, download the desktop app.

## Install

Get the package for your system from the [latest release](https://github.com/miskibin/synkopa/releases/latest):

| Platform | Package | Audio | Third-party plugins |
| --- | --- | --- | --- |
| **Windows** | `-setup.exe` installer | WASAPI, ASIO | VST3 & CLAP instruments & effects |
| **Linux** | `.deb`, `.rpm`, `.AppImage` | ALSA, JACK (incl. PipeWire JACK) | VST3 & CLAP instruments & effects, LV2 effects |
| **macOS** | `.dmg` (Apple Silicon, macOS 13.4+) | Core Audio | VST3 & CLAP instruments & effects |

> **Note**
>
> **First launch.** The macOS build is not notarized yet: open it once, then allow it in System Settings → Privacy & Security → **Open Anyway**, or run `xattr -dr com.apple.quarantine /Applications/Synkopa.app`. The AppImage needs `chmod +x`. If Windows SmartScreen appears, choose **More info → Run anyway**.
