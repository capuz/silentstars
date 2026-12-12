---
repo: "doublegate/RustyNES"
name: "RustyNES"
description: "[RustyNES] Cycle-accurate Nintendo Entertainment System NES emulator built in pure Rust — 221+ mappers, WebAssembly-ready, GGPO netplay, TAS tools, and RetroAchievements integration for game preservation. \"Precise. Pure. Powerful.\""
readmeQualityOk: true
url: "https://github.com/doublegate/RustyNES"
homepage: "https://doublegate.github.io/RustyNES/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["6502", "8-bit", "cross-platform", "cycle-accurate", "emulation", "emulator", "game-preservation", "ggpo", "lua", "mapper"]
stars: 10
forks: 7
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-12-18T19:20:12Z"
lastCommitAt: "2026-12-12T18:55:30Z"
lastReleaseAt: "2025-12-28T22:34:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 82
maintainers: ["doublegate", "lordra9-svg", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dfca0cef12293fb81a45de619cb63a401385321011b6252c17aa3548fc8a2b8/doublegate/RustyNES"
discussionCount: 0
---

# RustyNES

**RustyNES is a cycle-accurate Nintendo Entertainment System emulator written in
pure Rust.** It aims at the Mesen2 / higan / ares accuracy bar: one master clock,
every CPU cycle a real bus access, and the PPU caught up to each half of it, so a
sprite-zero hit, a mid-scanline scroll write or an MMC3 IRQ lands on the exact dot
without a per-game patch. It passes **AccuracyCoin 147/147** and matches the
Nintendulator `nestest` log with **zero diff**.

Around that core sits a complete, modern platform: 222 mapper families, the
Famicom Disk System, Vs. System and PlayChoice-10 arcade boards, rollback
netplay, RetroAchievements, a TAStudio piano-roll editor, a Mesen2-class
debugger, HD packs, a shader stack, and native apps for desktop, the browser,
Android, iOS and RetroArch, all on one bit-deterministic core.

**[Play it in your browser](https://doublegate.github.io/RustyNES/)**, no
install required.
