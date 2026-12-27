---
repo: "xcx0902/florrio-world"
name: "florrio-world"
description: "Florrio World (Official florr.io's Current Version) Open Source Project (Under development; Some petals/mobs behavior not implemented or checked)"
originalDescription: "Florrio World (Official florr.io's Current Version) Open Source Project (Under development; Some petals/mobs behavior not implemented or checked)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xcx0902/florrio-world"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [57, 23]
stars: 25
forks: 10
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-11-30T02:30:07Z"
lastCommitAt: "2026-12-27T10:04:58Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 47
maintainers: ["xcx0902", "Crystal-awa", "Crystal-uwu"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5775c3357dbbfc11d429d2cf82bd71f5003da279e9019a97e2affc24b17ae3f/xcx0902/florrio-world"
---

# florrio-world

A server-side rebuild project for the current version of florr.io. It uses the fixed original client and implements an independent C++20 authoritative server. The client identity is selected by `data/client.json`. The map, protocol, content, and gameplay rules are each loaded from their own current-version data.

## Local Run

For first-time installation, read the [complete installation and startup tutorial](https://github.com/xcx0902/florrio-world/blob/HEAD/INSTALLATION.md). It covers dependency installation, building, starting, and common issues for Windows (WSL2), Linux, and macOS.

You need Node.js 22+, CMake 3.20+, a C++20 compiler, SQLite3, and OpenSSL 3.0+ Crypto development libraries. The first build downloads fixed-version Boost header files.

```sh
npm ci
npm run build
npm start
```

Open **<http://localhost:8490/>** or **<http://127.0.0.1:8490/>**. The default save file is `data/local/guests.sqlite`. The port can be changed with `WORLD_PREVIEW_PORT` or `--port`.
