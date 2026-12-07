---
repo: "dezaetterg/take-web"
name: "take-web"
description: "Fast, privacy-focused Linux browser built with Rust, GTK4, and WebKitGTK 6. Features built-in offline neural translation (Bergamot WASM), anti-fingerprinting, and a tiny memory footprint."
readmeQualityOk: true
url: "https://github.com/dezaetterg/take-web"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [61, 21]
topics: ["adblocker", "browser", "dekstop-app", "linux", "privacy", "privacy-first", "rust", "translation", "webkitgtk"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-30T10:18:21Z"
lastCommitAt: "2026-12-07T12:20:51Z"
lastReleaseAt: "2026-11-05T13:04:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["dezaetterg"]
openGraphImageUrl: "https://opengraph.githubassets.com/93c3a3696b203694a2dbfd04203374a65e9075e041a59b5f40a34eba9f3caa3c/dezaetterg/take-web"
---

# TakeWeb

A Linux browser built with GTK4, Libadwaita, and WebKitGTK. Vertical tabs, engine-level tracker blocking, and local page translation.

**English** | [Русский](https://github.com/dezaetterg/take-web/blob/HEAD/README.ru.md)

## Motivation

TakeWeb is built to keep RAM usage bounded across multiple open tabs without telemetry or cloud dependencies, using a native GTK4 interface and vertical tab management.

**Status: Beta (`0.1.2-beta`).** Used daily, tested manually across five Linux setups:
- Intel Core i7-3520M + Intel HD Graphics 4000 (Linux Mint, Cinnamon on X11)
- Intel Core i5-5300U + Intel HD Graphics 5500, 16 GiB DDR3 RAM (Arch Linux, GNOME 51.1 on Wayland)
- AMD Radeon R7 360 (Debian 13 Trixie, GNOME on Wayland)
- NVIDIA RTX 3070 (Arch Linux, GNOME on Wayland)
- NVIDIA RTX 4060, Ryzen 5 5600, 32 GiB RAM (PikaOS / Debian Sid, GNOME on Wayland)

Other hardware and compositor setups are untested. Expect bugs in site compatibility, GPU compositing, or memory usage on heavy web apps. Report issues with `RUST_LOG=info` logs using [the bug report template](https://github.com/dezaetterg/take-web/blob/HEAD/.github/ISSUE_TEMPLATE/bug_report.md).
