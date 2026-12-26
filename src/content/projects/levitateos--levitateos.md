---
repo: "LevitateOS/LevitateOS"
name: "LevitateOS"
description: "A Linux distribution where you maintain your own packages. Write simple Rhai recipes, build from source, with local AI assistance. Full control, no upstream dependencies."
readmeQualityOk: true
url: "https://github.com/LevitateOS/LevitateOS"
homepage: "https://www.levitateos.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["alpine", "linux", "package-manager", "rockylinux", "rust"]
stars: 10
forks: 0
openIssues: 33
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-01-03T17:23:53Z"
lastCommitAt: "2026-12-26T20:45:43Z"
lastReleaseAt: "2026-12-11T03:45:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 80
undervaluedScore: 60
maintainers: ["vinchtech"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f695fa69aa872f8e063ae909ca7dbc5497d32dc6a629201c6ae11962ab8618d/LevitateOS/LevitateOS"
---

# LevitateOS

This repository builds four operating systems, LevitateOS, EmberOS, AcornOCI
and AcornOS, and the tools they are made with.

## 1. What this is

LevitateOS, EmberOS, AcornOCI and AcornOS are independent operating systems.
Their userlands are built from Fedora 45 RPM packages (LevitateOS), Rocky Linux
10 RPM packages (EmberOS) and Alpine 3.25 APK packages (AcornOCI and AcornOS).
Those package sets are our parts supplier and nothing more. The
kernel (built from pinned source), the installer, the `rec*` tools, A/B booting
and Recipe are our own. `dnf` and `apk` never run, here or on an installed
system.

What differs is declared in each variant's `distro.toml`
([LevitateOS](https://github.com/LevitateOS/LevitateOS/blob/HEAD/distro/variants/levitate/distro.toml),
[EmberOS](https://github.com/LevitateOS/LevitateOS/blob/HEAD/distro/variants/ember/distro.toml),
[AcornOS](https://github.com/LevitateOS/LevitateOS/blob/HEAD/distro/variants/acorn/distro.toml)). AcornOCI is built from AcornOS's:
