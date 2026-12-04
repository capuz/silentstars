---
repo: "saitatter/tera-server-emulator"
name: "tera-server-emulator"
description: "Clean-room C# (.NET 9) server emulator and custom launcher for TERA Online PC (Gameforge EU 115.02 x64) under AGPL-3.0."
readmeQualityOk: true
url: "https://github.com/saitatter/tera-server-emulator"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-30T08:56:52Z"
lastCommitAt: "2026-12-04T04:38:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["saitatter"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a26e00c9d34bc20df48623dae18eeab86bed5739d6fc552b4a172cfbdbd5ccc/saitatter/tera-server-emulator"
---

# TERA Online — Offline & LAN Server Emulator (`GF 115.02` x64)

An open-source **TERA Online** PC server emulator and custom launcher written in **Rust** with a **GPUI** launcher, targeting the final official PC client (**Gameforge EU `115.02` x64**). The code is original. Curated gameplay tables in `assets/game` hold balance data that the client DataCenter does not ship, taken from publicly available TERA datasheets.

Run the unmodified `TERA.exe` client locally or over LAN with native Bluehole/Pike stream cipher cryptography, typed binary packet serialization, a GPUI launcher with `WM_COPYDATA` IPC, and an automated Rust test suite.
