---
repo: "eugenehp/muse-rs"
name: "muse-rs"
description: "Rust client for Muse EEG headsets over BLE"
readmeQualityOk: true
url: "https://github.com/eugenehp/muse-rs"
homepage: "https://crates.io/crates/muse-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ble", "cross-platform", "eeg", "muse", "ppg", "rust", "tui"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-02-21T00:25:55Z"
lastCommitAt: "2026-12-22T08:49:02Z"
lastReleaseAt: "2026-12-21T23:46:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 42
maintainers: ["eugenehp"]
openGraphImageUrl: "https://opengraph.githubassets.com/1eba7e60a88f822a57e872623b9180a375f30a60505e120356b11a58b71213d2/eugenehp/muse-rs"
---

# muse-rs

A Rust library and terminal UI for streaming real-time sensor data from
**Muse EEG headsets** over Bluetooth Low Energy.

Supports every Muse model — including the newer Muse S running the **Athena**
firmware — and automatically selects the correct protocol at connection time.

## EEG view

## PPG view

## Web view

## Installation

```shell
cargo add muse-rs
```

---

## Supported hardware

| Model | Firmware | EEG ch | Optical | AUX | Detection |
|---|---|---|---|---|---|
| Muse 1 (2014) | Classic | 4 | ✗ | ✗ | default |
| Muse 2 | Classic | 4 | 3 ch (`Ppg`) | ✓ | default |
| Muse S | Classic | 4 | 3 ch (`Ppg`) | ✓ | default |
| Muse S | **Athena** | 4 or 8 | 4, 8 or 16 lanes (`Optics`) | ✗ | auto-detected |

Athena optical data is decoded from 20-bit LE packed samples into
`MuseEvent::Optics` — 4, 8 or 16 lanes at 64 Hz depending on the preset
(`OpticsLayout`; `protocol::athena_preset_layout` maps a preset to its
layout). Set `MuseClientConfig::athena_preset` to start in a specific one.

Athena EEG supports both 4-channel (tag `0x11`, 4 samples/pkt) and 8-channel
(tag `0x12`, 2 samples/pkt) modes depending on the preset.

---
