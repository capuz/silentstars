---
repo: "MakeNodeGreatAgain/h2lean"
name: "h2lean"
description: "Pure-JS HTTP/2 for Node.js — drop-in node:http2 replacement (server & client, h2c & TLS), zero dependencies. Up to 6× less CPU per request."
readmeQualityOk: true
url: "https://github.com/MakeNodeGreatAgain/h2lean"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-09T16:35:53Z"
lastCommitAt: "2026-12-15T21:36:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["MakeNodeGreatAgain"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1451616614/e7457839-b90d-424a-bd5c-7813b5a7918b"
---

### The pure-JavaScript HTTP/2 stack for Node.js

**Drop-in replacement for `node:http2` — without the nghttp2 C layer.**

Up to **6× less CPU per request** and **5× more RPS** than `node:http2` — measured, paired, and reproducible. Outperforms even uWebSockets (C++) at some real-world workloads.

---

## 📑 Table of Contents

- ⚡ [Why h2lean?](#-why-h2lean)
- 🏎 [Performance](#-performance)
- 🔌 [Compatibility — Drop-in Replacement](#-compatibility--drop-in-replacement)
- 📦 [Installation](#-installation)
- 🚀 [Getting Started](#-getting-started)
  - [Server — the `(req, res)` API](#server--the-req-res-api)
  - [Server — the raw `Http2Stream` API](#server--the-raw-http2stream-api)
  - [Secure server (h2s / TLS)](#secure-server-h2s--tls)
  - [Client — `connect()`](#client--connect)
  - [Fastify and other frameworks](#fastify-and-other-frameworks)
  - [h2lean as the HTTP/2 client of an undici `fetch`](#h2lean-as-the-http2-client-of-an-undici-fetch)
  - [Monkey-patching for frameworks without injection](#monkey-patching-for-frameworks-without-injection)
- 🛠 [Advanced Tuning](#-advanced-tuning)
- 🔒 [Security](#-security)
- ⚠ [Known Divergences](#-known-divergences)
- 📚…
