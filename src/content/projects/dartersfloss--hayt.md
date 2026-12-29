---
repo: "dartersfloss/hayt"
name: "hayt"
description: "Clean-room ARM64/Metal compatibility layer for Apple Silicon"
readmeQualityOk: true
url: "https://github.com/dartersfloss/hayt"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 12
forks: 2
openIssues: 4
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-12-24T05:08:38Z"
lastCommitAt: "2026-12-29T17:51:17Z"
lastReleaseAt: "2026-12-29T06:42:28Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 41
maintainers: ["dartersfloss", "kali113", "alexesprit"]
openGraphImageUrl: "https://opengraph.githubassets.com/a96ddd39bcd7859794965af5d6d9a6fa0d97edc8342fa3ee101dbc6cb5a7f9ec/dartersfloss/hayt"
---

# Hayt

**Hayt** is a clean-room, GPL-3.0-or-later **ARM64/Metal** compatibility layer for Apple Silicon (M1–M5, Apple GPU families 7–10, 16 GB+ unified memory).

Hayt runs natively on Apple Silicon, auto-selecting an externally installed **Mast Framework** (`arm64-mast` on macOS 27+, bypassing Wine and `wineserver`) when present with external-bridge support (or a local dev CrossArch signing profile), with automatic fallback to **Native ARM64 Wine 12 + ARM64EC** (`FEX-darwin` or `CrossArchitecture.framework`) on macOS 15–26 or zero-Mast setups — zero Rosetta 2 and zero external Apple Metal Shader Converter (`libmetalirconverter`) or GPTK `.dmg` requirement.
