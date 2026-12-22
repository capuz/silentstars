---
repo: "jasonherald/rtl-sdr"
name: "rtl-sdr"
description: "Software-defined radio app in Rust. Native GTK4 (Linux) + SwiftUI (macOS) frontends over one headless engine. RTL-SDR driver port, FM/AM/SSB demod, rtl_tcp server+client, scanner, on-device transcription."
readmeQualityOk: true
url: "https://github.com/jasonherald/rtl-sdr"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 11
forks: 2
openIssues: 127
closedIssues: 485
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-04T17:24:56Z"
lastCommitAt: "2026-12-22T20:15:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 91
undervaluedScore: 34
maintainers: ["jasonherald"]
openGraphImageUrl: "https://opengraph.githubassets.com/14b2ae649fcacabf2520096946289fa4e5fd877f4e66cf4130cc8223d5b564bd/jasonherald/rtl-sdr"
discussionCount: 0
---

# SDR-RS

SDR-RS is a **Linux software-defined radio receiver** written in Rust with GTK4 and libadwaita. Tune an RTL-SDR or Airspy, connect to a remote receiver, or replay an IQ recording. Scan bookmarked channels with live captions, or let the radio automatically capture satellite images and weather charts.

[Build and install](#build-and-install) · [Try it without a radio](#try-it-without-a-radio) · [First station](#tune-your-first-station) · [Capture gallery](https://github.com/jasonherald/rtl-sdr/blob/HEAD/images/README.md) · [Keyboard shortcuts](#keyboard-shortcuts) · [Architecture](#architecture)

## Build and install

Install Rust with [rustup](https://rustup.rs/). The [toolchain file](https://github.com/jasonherald/rtl-sdr/blob/HEAD/rust-toolchain.toml) selects **Rust 1.100.1** with Clippy and rustfmt. The workspace uses the 2024 edition.

The desktop app needs GTK 4.10+, libadwaita 1.5+, PipeWire, libusb and D-Bus. The commands below include the build tools for the default **Whisper CPU** backend. A GPU is optional.

**Arch Linux**

```bash
sudo pacman -S base-devel git gtk4 libadwaita pipewire libusb dbus clang cmake
```
