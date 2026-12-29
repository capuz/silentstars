---
repo: "Lemon4ksan/goose-wing"
name: "goose-wing"
description: "Zero-allocation HTTP/1.1, HTTP/2, HTTP/3, QUIC, and TLS 1.3 protocol engine and web framework for the Goose language"
readmeQualityOk: true
url: "https://github.com/Lemon4ksan/goose-wing"
language: "Goose"
languages: ["Goose"]
languagePcts: [77]
topics: ["goose", "goose-lang", "http", "http2", "http3", "networking", "quic", "tls", "web-framework", "grpc"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-11-27T19:17:29Z"
lastCommitAt: "2026-12-29T14:33:14Z"
lastReleaseAt: "2026-12-27T17:47:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 52
maintainers: ["Lemon4ksan", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f661ad528ebb9e923c7ea9b8593acedda02c9bf4feb5be9f1cfa20b2e5587ca/Lemon4ksan/goose-wing"
discussionCount: 0
---

# goose-wing

`goose-wing` is an HTTP/1.1, HTTP/2, HTTP/3, QUIC, and TLS 1.3 library for the
[Goose programming language](https://github.com/aardappel/goose) with
fixed-capacity `u8[..N]` buffers, borrowed `const u8[:]` slices, and zero
link-time OpenSSL, Schannel, or `liburing` dependencies.

Supported platforms: Linux `x86_64`, macOS `arm64`, and Windows `x86_64` (GCC or
Clang compiles C11 shims in `shim/`).

## Choose an import style

Since `v0.8.0`, `goose-wing` supports three ways to import packages depending on
how much of the stack you want to compile.

### 1. Full stack (`wing`)

Import the umbrella root when you need the client, server, TLS, HTTP/1-3, QUIC,
or gRPC together:

```goose
import std;
import crypto from "SorinS/goose-crypto@v1.0.0";
import goose_core from "Lemon4ksan/goose-core@v0.1.0";
import url from "Lemon4ksan/goose-url@v0.1.0";
import wing from "Lemon4ksan/goose-wing@v0.8.0";
```
