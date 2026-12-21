---
repo: "doublegate/RustyNES"
name: "RustyNES"
description: "[RustyNES] Cycle-accurate Nintendo Entertainment System NES emulator built in pure Rust — 265+ mappers, WebAssembly-ready, GGPO netplay, TAS tools, and RetroAchievements integration for game preservation. \"Precise. Pure. Powerful.\""
readmeQualityOk: true
url: "https://github.com/doublegate/RustyNES"
homepage: "https://doublegate.github.io/RustyNES/"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["6502", "8-bit", "cross-platform", "cycle-accurate", "emulation", "emulator", "game-preservation", "ggpo", "lua", "mapper"]
stars: 12
forks: 7
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-12-18T19:20:12Z"
lastCommitAt: "2026-12-21T19:51:01Z"
lastReleaseAt: "2025-12-28T22:34:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 79
maintainers: ["doublegate"]
openGraphImageUrl: "https://opengraph.githubassets.com/f42863a408330600682eb432ed988f91df7c4440266f1d1f1d4338f83e05b64b/doublegate/RustyNES"
discussionCount: 0
---

# RustyNES

**RustyNES is a cycle-accurate Nintendo Entertainment System emulator written in
pure Rust.** It aims at the Mesen2 / higan / ares accuracy bar: one master clock,
every CPU cycle a real bus access, and the PPU caught up to each half of it, so a
sprite-zero hit, a mid-scanline scroll write or an MMC3 IRQ lands on the exact dot
without a per-game patch. It passes **AccuracyCoin 147/147** and matches the
Nintendulator `nestest` log with **zero diff**.

Around that core sits a complete, [modern platform](https://github.com/doublegate/RustyNES/blob/HEAD/docs/modern-features.md): 265 mapper families, the
Famicom Disk System, Vs. System and PlayChoice-10 arcade boards, rollback
netplay, RetroAchievements, a TAStudio piano-roll editor, a Mesen2-class
debugger, HD packs, a shader stack, and native apps for desktop, the browser,
Android, iOS and RetroArch, all on one bit-deterministic core.

**[Play it in your browser](https://doublegate.github.io/RustyNES/)**, no
install required.
