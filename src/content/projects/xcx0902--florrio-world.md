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
languagePcts: [56, 25]
stars: 16
forks: 6
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-30T02:30:07Z"
lastCommitAt: "2026-12-21T14:41:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 47
maintainers: ["xcx0902", "lingyi-ling"]
openGraphImageUrl: "https://opengraph.githubassets.com/3beee7c8d5a6c9095c43126060c40191d5a253bc4ec1eb838902e0222d03a4ba/xcx0902/florrio-world"
---

# florrio-world

A server-side rebuild of the current version of florr.io. It uses a fixed original client and implements an independent C++20 authoritative server. The client identity is selected by `data/client.json`. The map, protocol, content, and gameplay rules are each loaded from their own current-version data.

## Local Run

For first-time installation, please read the [complete installation and startup tutorial](https://github.com/xcx0902/florrio-world/blob/HEAD/INSTALLATION.md). It covers dependency installation, building, startup, and common issues for Windows (WSL2), Linux, and macOS.

You need Node.js 22+, CMake 3.20+, a C++20 compiler, SQLite3, and the OpenSSL 3.0+ Crypto development library. The first build downloads a fixed version of the Boost headers.

```sh
npm ci
npm run build
npm start
```

Open **<http://localhost:8490/>** or **<http://127.0.0.1:8490/>**. The default save file is `data/local/guests.sqlite`. The port can be changed with `WORLD_PREVIEW_PORT` or `--port`.

To allow devices on the LAN to access the server via this machine's IP:

```sh
npm start -- --host 0.0.0.0
# Or use the environment variable: WORLD_PREVIEW_HOST=0.0.0.0 npm start
```
