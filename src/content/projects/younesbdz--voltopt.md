---
repo: "YounesBDz/voltopt"
name: "voltopt"
description: "VoltOpt — 100% offline Windows 10/11 universal laptop gaming optimizer & hardware auditor built with Rust + Tauri v2 (Intel/AMD/NVIDIA)"
readmeQualityOk: true
url: "https://github.com/YounesBDz/voltopt"
homepage: "https://github.com/YounesBDz/voltopt/releases/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [59]
topics: ["amd", "desktop-app", "gaming", "hardware-monitor", "intel", "laptop", "nvidia", "offline", "optimizer", "performance"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-25T17:01:16Z"
lastCommitAt: "2026-12-27T15:41:27Z"
lastReleaseAt: "2026-12-26T13:34:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 46
maintainers: ["YounesBDz"]
openGraphImageUrl: "https://opengraph.githubassets.com/8afc11aa7f3a4cce9ef94dabf74d18d11fb3f1f6e30ca346f158ff430c346209/YounesBDz/voltopt"
discussionCount: 0
---

Verifies an atomic backup before changing anything, checks for external drift before Undo, and runs completely offline with zero telemetry.</p>

  &nbsp;&nbsp;

---

---

## Why I built this

Most Windows "gaming optimizers" fall into two camps: one-way PowerShell scripts that silently break laptop Turbo Boost (for example by disabling CPU C-states), or ad-heavy utilities running background services you never asked for.

VoltOpt is a single portable native Rust `.exe` with no installer, no WebView2 runtime, and no hidden telemetry daemon. It reads your actual hardware (Intel, AMD, NVIDIA), verifies an atomic backup snapshot before changing a single setting, reports every command exit status honestly, and lets you roll back cleanly without clobbering changes made later by Windows Update or a GPU driver install.

---

## Safety first: Atomic Backup, Verified Rollback & Diff-Before-Undo

Before VoltOpt touches any registry key, power plan value, or service, it atomically writes and verifies two local files under `%LOCALAPPDATA%\VoltOpt\`:
