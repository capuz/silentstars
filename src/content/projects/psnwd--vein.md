---
repo: "psnwd/vein"
name: "vein"
description: "A stupidly fast, HTTP framework for Blood - typed binding, middleware, streaming, SSE/WebSockets."
readmeQualityOk: true
url: "https://github.com/psnwd/vein"
homepage: "https://bloodvein.xyz"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [78, 22]
topics: ["blood", "blood-lang", "framework", "http-framework", "middleware", "rest-api", "server", "websockets"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-26T07:22:16Z"
lastCommitAt: "2026-12-29T05:35:28Z"
lastReleaseAt: "2026-12-29T05:36:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 65
maintainers: ["psnwd", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1512238095/2b7cd58c-cb56-46f6-b3bf-0799bb3eb093"
fundingLinks: ["KO_FI:https://ko-fi.com/B1U228EJ3B"]
discussionCount: 0
---

Small, direct routing with typed inputs, validation, sessions, templates, streaming, SSE, WebSockets, TLS and HTTP/2.

Vein keeps a small, direct API: a router with `:params` and `*wildcards`, groups, middleware
chains, and a `Context` holding request data and response helpers. On top of that it adds the
things a real service tends to need: typed extractors and validation, sessions and cookies,
templates, streaming and SSE, WebSockets, built-in middleware, TLS and HTTP/2, and both
in-memory and live test helpers. It is written in idiomatic Blood, lives in one `vein` namespace,
and adds one dependency to your package.

> **Pre-alpha:** Vein and Blood are early and evolving. The TLS, crypto and HTTP/2 pieces used by
> `pkg/http` and `pkg/tls` are unaudited, so do not expose them to hostile production traffic yet.

## Quick start

**1. Add Vein to your package.** Blood has no central registry: packages are fetched from Git
and pinned in `package.lock`. Pin the newest release tag (currently `v0.2.1`; check
[Releases](https://github.com/psnwd/vein/releases) for a newer one):

```sh
blood pkg add github:psnwd/vein@v0.2.1
blood pkg lock
```
