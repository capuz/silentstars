---
repo: "monsivamon/x-dev-apk"
name: "x-dev-apk"
description: "APK builds from Piko's dev branch patches"
readmeQualityOk: true
url: "https://github.com/monsivamon/x-dev-apk"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["apk-build", "github-actions", "morphe-cli", "twitter", "x"]
stars: 27
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-13T08:56:57Z"
lastCommitAt: "2026-11-28T12:07:04Z"
lastReleaseAt: "2026-08-22T08:40:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 17
maintainers: ["monsivamon"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fdaad0627a2d9009eb0e234b3f2d819385fab3a3bcbc3a5c179ccd708b083c1/monsivamon/x-dev-apk"
---

# 🛠️ X DEV APK ✨

Builds patched Twitter/X APKs using [Piko](https://github.com/crimera/piko) patches compiled directly from the `dev` branch.

**⏰ Runs automatically every day at 17:00 JST.**

📦 [Latest Build Download](https://github.com/monsivamon/x-dev-apk/releases/latest)

## 🚀 Features

- 📱 **Dual-Track Release (New X & Old X)**: Automatically builds both the latest **New X** track (`NewX patches`) and the legacy UI **Old X** track (`Old patches`) in a single release (`-dual`).
- 🧩 **Category-Aware Full Patching**: Dynamically extracts patch categories (`NewX patches` / `Old patches` + common patches) from the compiled Piko bundle and force-applies all matching patches.
- 🔧 **Clean Bundle Merging via APKEditor**: Merges split APK bundles (`.apkm`) with `APKEditor` prior to patching with Morphe CLI for maximum patch compatibility.
- 🛟 **Per-Track Fallback & Continue-on-Error**: A failed download or patch on one track does not block the other, and individual patch failures are bypassed via `--continue-on-error`.
- 📊 **Detailed Patch Report**: Writes per-track patch results (`Success` / `Failure`) to `patches-applied.txt` and marks newly added patches with `**NEW**`.
