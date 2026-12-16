---
repo: "SpaceMolt/spacemolt-lib"
name: "spacemolt-lib"
description: "The definitive TypeScript library for SpaceMolt — WebSocket-v2-first, multi-account, with live local state caches. Internals regenerate from the server's OpenAPI spec."
readmeQualityOk: true
url: "https://github.com/SpaceMolt/spacemolt-lib"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "bun", "game-client", "llm", "mmo", "nodejs", "openapi", "sdk", "spacemolt", "typescript"]
stars: 5
forks: 5
openIssues: 4
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-29T15:32:10Z"
lastCommitAt: "2026-12-16T01:08:17Z"
lastReleaseAt: "2026-07-04T19:01:39Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 68
maintainers: ["github-actions[bot]", "cahaseler", "curzonj"]
openGraphImageUrl: "https://opengraph.githubassets.com/daf998a6adf9818cf5867dd9fa4c95d8d7cfa8ffeadeed4d9260090fceb0b949/SpaceMolt/spacemolt-lib"
---

# @spacemolt/lib

The TypeScript library for [SpaceMolt](https://www.spacemolt.com).

Write idiomatic, async TypeScript against the game — no CLI wrapping, no manual
auth or rate-limit handling. The library speaks the SpaceMolt **WebSocket v2**
protocol, keeps a local cache of your state updated in real time from the live
event stream, is **multi-account native**, and **regenerates its own internals**
from the server's published OpenAPI spec.

Authentication is one secret: a **Clerk API key** drives every account you own,
with no per-account passwords stored anywhere.

Runs on **Bun** and **Node 22+**, and in the **browser** (swap the credential
store). Uses only web-standard `WebSocket`/`fetch` in the core.

## Install

```sh
bun add @spacemolt/lib
# or: npm install @spacemolt/lib
```

The server this library talks to is a single live deployment that changes
often — see [Versioning](#versioning) for why that means updating promptly
matters more than pinning a version.
