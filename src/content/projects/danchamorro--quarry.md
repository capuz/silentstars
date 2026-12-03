---
repo: "danchamorro/quarry"
name: "quarry"
description: "GPU-accelerated open-source CSV/TSV editor & CLI in Rust + GPUI for macOS, Linux & Omarchy. Multi-GB files, zero telemetry — built 100% with AI coding agents."
readmeQualityOk: true
url: "https://github.com/danchamorro/quarry"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [69, 28]
topics: ["csv", "gpui", "hyprland", "linux", "macos", "omarchy", "open-source", "rust", "tsv", "wayland"]
stars: 8
forks: 0
openIssues: 1
closedIssues: 101
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-15T02:53:17Z"
lastCommitAt: "2026-12-03T01:59:29Z"
lastReleaseAt: "2026-11-30T02:09:40Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 60
maintainers: ["danchamorro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1334744249/e053aea9-e83d-413d-8323-8e7722e890ac"
discussionCount: 1
---

Zero telemetry · Offline by default (optional signed updates) ·

Quarry opens, searches, filters, cleans, sorts, deduplicates, joins, splices, and edits delimited files that are tens of gigabytes—or terabytes via bounded section windows—without loading the entire file into memory. It is written in native Rust with a GPU-rendered [GPUI](https://github.com/danchamorro/quarry/blob/HEAD/docs/adr/0013-adopt-gpui-desktop-frontend.md) frontend, parallel SIMD structural indexing, bounded out-of-core disk spilling, and atomic file-safety guards.

---

## Demo

*Quarry running natively on Wayland / Hyprland (Omarchy): opening a 3.4 GiB, 10-million-row CSV instantaneously, jumping straight to row 7.5M (`Ctrl+L`), filtering 10M rows with the Query Bar (`/`), inspecting Pretty JSON (`Ctrl+I`), browsing multi-file workflows in the Command Palette (`Ctrl+K`), and syncing Omarchy system themes live without restarting. Current releases also ship signed and notarized Apple Silicon macOS builds (`.dmg` / `.zip`) and Ubuntu/Debian `.deb` packages alongside universal Linux `.tar.gz` bundles.*

https://github.com/user-attachments/assets/573d5306-ead1-4f55-ad62-06525038e089

---
