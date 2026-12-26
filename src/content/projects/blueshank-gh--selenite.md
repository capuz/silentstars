---
repo: "blueshank-gh/selenite"
name: "selenite"
description: "A lua agnostic communication library."
readmeQualityOk: true
url: "https://github.com/blueshank-gh/selenite"
homepage: "https://selenite-lua.dev"
language: "C++"
languages: ["C++", "Lua"]
languagePcts: [69, 25]
stars: 7
forks: 0
openIssues: 4
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T02:22:00Z"
lastCommitAt: "2026-12-26T23:46:09Z"
lastReleaseAt: "2026-12-22T16:17:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 56
maintainers: ["blueshank-gh"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ef2668e0589f3aa790fd3d66cbc64a90e8c041722c9ed4cb077496282e03e5e/blueshank-gh/selenite"
---

---

Selenite is a Lua-agnostic communication library.\
Exposes application-level networking to Lua and keeps the network core in C++.\
Providing runtime dispatch, raw TCP and UDP, HTTP, WebSocket, RPC, MQTT, NATS, Redis, Postgres and MySQL/MariaDB SQL clients, WebRTC data channels, binary buffers, codecs, and small crypto helpers.

> **Warning**
>
> Selenite is in early development.\
> No `selenite.*` module is feature-complete, and breaking changes are expected.

## Build

Clone with submodules, then configure and build a preset:

```powershell
cmake --preset windows-x64
cmake --build --preset release --parallel
```

Use `linux-x64` in place of `windows-x64` on Linux.\
Requirements, optional dependencies, cross-compilation, and all presets are in the [Getting Started](https://github.com/blueshank-gh/selenite/wiki/Getting-Started) guide.
