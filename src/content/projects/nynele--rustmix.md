---
repo: "Nynele/RustMix"
name: "RustMix"
description: "A lightweight, native Windows audio mixer written in Rust. Route every app to its own channel — Game, Chat, Media, Mic and Aux — with per-channel volume, EQ, presets and ChatMix, without the bloat."
readmeQualityOk: true
url: "https://github.com/Nynele/RustMix"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 16
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-25T22:13:05Z"
lastCommitAt: "2026-12-28T14:31:25Z"
lastReleaseAt: "2026-12-28T14:16:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 81
undervaluedScore: 19
maintainers: ["Nynele"]
openGraphImageUrl: "https://opengraph.githubassets.com/930069722d639076b47c4d2e83d56392c32a5668c63b5e7624c27fce44093e6c/Nynele/RustMix"
---

No Electron. No WebView. No bloat. Every app gets its own channel.

---

## Screenshots

---

## Features

### Phase 1 — Core Mixer (Native Rust + WASAPI)
- **Per-app audio sessions:** Live enumeration and session notifications via Windows WASAPI (`IAudioSessionManager2`).
- **6 mixer channels:** `Master`, `Game`, `Chat`, `Media`, `Aux`, and `Mic` with independent volume sliders, mute toggles, and real-time peak meters.
- **ChatMix balance:** Smooth Game/Chat crossfader with clamped safe deserialization.
- **Per-channel DSP:** Parametric EQ, presets, spatial audio ring, boost, and smart volume controls.
- **Microphone DSP chain:** Capture, level metering, mute, noise cancellation, noise gate, compressor, and custom presets.
- **App-to-channel routing & persistence:** Save and restore channel volumes, mutes, devices, EQ/effects, mic DSP, app assignments, appearance (theme, Mica/Acrylic backdrop, accent RGB), and startup/tray settings.
- **Native WinUI 3 UI & system tray:** Built with pure Rust `windows-reactor` (no WebView/Electron), plus a compact tray quick-mixer flyout.
