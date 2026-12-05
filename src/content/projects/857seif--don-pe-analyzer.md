---
repo: "857seif/don-pe-analyzer"
name: "don-pe-analyzer"
description: "Dissect On Neutralized Static PE analyzer in Rust with GUI and CLI: triage, unpacking, entropy, behaviour and IOC analysis for malware analysts."
readmeQualityOk: true
url: "https://github.com/857seif/don-pe-analyzer"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 32
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-06T12:05:21Z"
lastCommitAt: "2026-12-05T19:39:54Z"
lastReleaseAt: "2026-12-01T18:26:56Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 43
maintainers: ["857seif", "jendtra"]
openGraphImageUrl: "https://opengraph.githubassets.com/59560850f1523c97a6ac513448ff5acb1d50485936ff688c73a6765bd1f0dcab/857seif/don-pe-analyzer"
---

# DON

### Static analyzer for Windows programs and many other file types

**Read what is inside a file without ever running it.**

`native desktop app (egui)` · `command line` · `static analysis only` · `nothing is ever executed`

---

> **Important, in one sentence:** Don reads files. It never runs them. Everything in this document describes reading, parsing, scoring and reporting. The only things that touch the network are features you set up yourself and confirm (a VirusTotal hash lookup, a CAPE server you host, an optional AI summary provider), and each one says so on screen.

> **About the build:** the desktop window is a **native egui application**. It is **not** a Tauri or web-view app. The program ships as two binaries: `don` (the command line) and `don-gui` (the window). Both use the same analysis engine, so the window and the terminal print the same results.
