---
repo: "OktzO/oktz-rs"
name: "oktz-rs"
description: "Whatsapp Bot With Rust."
readmeQualityOk: true
url: "https://github.com/OktzO/oktz-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 19
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-19T14:09:01Z"
lastCommitAt: "2026-12-21T11:03:42Z"
lastReleaseAt: "2026-10-24T08:10:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["OktzO"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffad88589c9faca303a68ea3a879453174b1be41adb4acdb38160e7796c65b1e/OktzO/oktz-rs"
---

# oktz-rs

**Modular Rust WhatsApp bot engine with compile-time plugins, multi-language support, and Turso database backup.**

---

## Overview

`oktz-rs` is a standalone Rust WhatsApp bot engine. Rust is the single source of truth for behavior: every command runs as a strongly typed plugin compiled directly into a single static binary with per-plugin permissions, cooldowns, and energy gates. Node.js is only a thin bootstrap for hosting panels, not a plugin runtime.

This repository **never commits compiled binaries**. On first boot, the zero-dependency `launcher.js` fetches the latest static Linux `x86_64` binary from GitHub Releases into `bin/oktz`, keeping clones lightweight and letting hosting panels run without a Rust toolchain.
