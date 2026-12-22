---
repo: "BioBuch/Rewind"
name: "Rewind"
description: "Bloat-free Windows 11 instant-replay clipper — WGC/DXGI capture, GPU HEVC/AV1/H.264, RAM ring buffer, Rust."
readmeQualityOk: true
url: "https://github.com/BioBuch/Rewind"
homepage: "https://biobuch.github.io/Rewind/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["windows-11", "amf", "av1", "discord-clips", "dxgi", "egui", "game-capture", "hevc", "medal-alternative", "nvenc"]
stars: 27
forks: 2
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-22T14:21:18Z"
lastCommitAt: "2026-12-22T20:20:37Z"
lastReleaseAt: "2026-11-29T18:38:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 51
maintainers: ["BioBuch", "redivonaut"]
openGraphImageUrl: "https://opengraph.githubassets.com/364aa8894d377626a801983b069342a8c65012612d93d15d525dda50a5585e96/BioBuch/Rewind"
---

# Rewind

**Rewind Clipper — a fast, local-only game clipper and clipping software for Windows 11.**

---

Rewind captures your gameplay in the background using a rolling RAM buffer — and lets you toggle manual game or screen recording anytime — saving crisp, synchronized MP4/MKV clips without cloud accounts, telemetry, or heavy overlays.

**Requirements:** Windows 11 (x64); a GPU with NVIDIA NVENC, AMD AMF, or Intel QuickSync for hardware encoding; ~78 MB daemon working set at 1080p60 HEVC desktop capture (scales with active game motion and buffer length up to 48 MB–4 GB); no kernel driver install; daemon requests UAC elevation so global hotkeys work over elevated games.

**What it is not:** No overlay injection, no game-memory reading, no cloud accounts, no telemetry, no bundled `ffmpeg.exe`; release binaries are currently unsigned.

## Screenshots

## Memory Footprint

Unlike Electron or Overwolf-based clippers, Rewind splits into a tiny native Rust tray daemon and an ephemeral `egui` UI that exits completely (`0 MB` UI RAM) when closed:
