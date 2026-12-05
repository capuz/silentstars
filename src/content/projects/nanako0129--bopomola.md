---
repo: "Nanako0129/BopoMola"
name: "BopoMola"
description: "BopoMola (善解輸入法): an open-source macOS Bopomofo input method that prioritizes choosing the correct homophone characters"
originalDescription: "善解輸入法（BopoMola）：以選對同音字為第一優先的開源 macOS 注音輸入法"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Nanako0129/BopoMola"
homepage: "https://bopomola.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [57]
topics: ["bopomofo", "ime", "input-method", "language-model", "macos", "rust", "swift", "taiwan", "traditional-chinese", "zhuyin"]
stars: 73
forks: 5
openIssues: 7
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-08T03:10:12Z"
lastCommitAt: "2026-12-05T19:40:08Z"
lastReleaseAt: "2026-11-09T07:31:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 36
maintainers: ["Nanako0129", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad33b2fcb6ca6db2fab5a4cdee886e49aaec1053f18999c715d9c987b74dc0dd/Nanako0129/BopoMola"
fundingLinks: ["PATREON:https://patreon.com/Nanako0129"]
---

**BopoMola (善解輸入法)** (formerly `shanjie`) supports macOS 26 (Tahoe) and later on Apple silicon, and Windows 10 22H2 / Windows 11 (x64, ARM64). All decoding, prediction, and candidate-selection memory run locally. It makes no network connections except when checking for updates. In a measured run on a MacBook Air M1 with v1.0.0, the p95 processing time per keystroke was `3.83 ms`, and engine memory RSS was `380 MB` for chat and `376 MB` for written text. Sentence-level accuracy on the development set `dev302` was `95.0%` for chat and `95.7%` for written text. For the detailed methodology and full data, see https://bopomola.dev/how and https://bopomola.dev/benchmark .

---

## Live Typing Comparison

The four clips above are unedited screen recordings from a macOS virtual machine (recorded with 善解 v0.9.1). The exact same keystroke sequence was sent simultaneously to Apple's built-in Bopomofo input method and to 善解 for comparison.
