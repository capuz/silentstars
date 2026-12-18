---
repo: "ttezer/gtfs-analyzer"
name: "gtfs-analyzer"
description: "Browser-based open-source GTFS validator & feed quality analyzer; data stays on-device."
originalDescription: "EN: Browser-based open-source GTFS validator & feed quality analyzer; data stays on-device. TR: Tarayıcıda çalışan açık kaynak GTFS doğrulayıcı ve kalite analiz aracı; veri cihazınızda kalır. JP: ブラウザで動作するオープンソースGTFSバリデーター・品質分析ツール。データは端末内で処理されます。"
descriptionLang: "tr"
readmeQualityOk: true
url: "https://github.com/ttezer/gtfs-analyzer"
homepage: "https://ttezer.github.io/gtfs-analyzer/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [54, 38]
topics: ["analyzer", "gtfs", "rust", "transit", "validator", "webassembly", "gtfs-analysis", "gtfs-feed", "gtfs-static", "gtfs-validator"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 163
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-16T20:06:07Z"
lastCommitAt: "2026-12-18T05:24:27Z"
lastReleaseAt: "2026-08-03T20:57:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 62
maintainers: ["ttezer"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e609491e4e7b44ec2d79ec3650db7248b03926634a1d92425bdb28d0c39b2bd/ttezer/gtfs-analyzer"
fundingLinks: ["GITHUB:https://github.com/ttezer"]
---

# GTFS Validator & Analyzer

🇹🇷 **Turkish** · 🇬🇧 [English](https://github.com/ttezer/gtfs-analyzer/blob/HEAD/README.en.md) · 🇯🇵 [日本語](https://github.com/ttezer/gtfs-analyzer/blob/HEAD/README.ja.md) · 🇫🇷 [Français](https://github.com/ttezer/gtfs-analyzer/blob/HEAD/README.fr.md)

**GTFS Validator & Analyzer** is an open-source **GTFS validator** that validates GTFS files and analyzes feed quality. The `.zip` uploaded to the web application is not sent to any server; validation runs on the user's device via **WebAssembly**. The same **663-rule** engine can be accessed in nine different ways:
