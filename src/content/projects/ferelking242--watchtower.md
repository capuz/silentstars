---
repo: "ferelking242/watchtower"
name: "watchtower"
description: "Free & open-source manga · anime · series · music · novels hub — cross-platform, self-hostable, extensible via JS plugins"
readmeQualityOk: true
url: "https://github.com/ferelking242/watchtower"
homepage: "https://watchtower-cyan.vercel.app"
language: "Dart"
languages: ["Dart"]
languagePcts: [97]
topics: ["watchtower"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-12T22:14:22Z"
lastCommitAt: "2026-11-30T12:18:56Z"
lastReleaseAt: "2026-06-04T15:26:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 69
maintainers: ["openhands-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bd004ce2fea62798fb925c7bf38827b02e75490c35794a9d5f8c8597eb0cc57/ferelking242/watchtower"
---

---

## ✨ Fonctionnalités

---

## 🏗️ Architecture

```
watchtower/
├── lib/                        ← Flutter app
│   ├── modules/                  UI by media (anime, manga, music, novels, player)
│   ├── eval/                     JS/Dart extension engine (QuickJS)
│   ├── remote/                   Embedded HTTP server (shelf — port 4567)
│   ├── services/                 Network, Aria2 downloads, anti-bot
│   ├── ffi/                      C bindings → Go torrent server
│   └── src/rust/                 Rust bindings (EPUB, image, custom TLS)
│
├── lib/cli/                    ← Headless CLI on the real Watchtower runtime
├── scripts/install-linux-headless.sh
│
├── rust/                       ← Rust library (flutter_rust_bridge 2.x)
└── go/                         ← BitTorrent client + HTTP streaming server
```

| Mode | Files | When to use |
|---|---|---|
| **Embedded** | `lib/remote/` — shelf port 4567 | Installed app (phone / desktop) |
| **Headless** | `watchtower --cli ...` — real Flutter/QuickJS runtime | CI, Linux servers, SSH… |

---
