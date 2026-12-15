---
repo: "nglmercer/tiktok-signer"
name: "tiktok-signer"
description: "Self-hosted TikTok LIVE transport written in Rust."
readmeQualityOk: true
url: "https://github.com/nglmercer/tiktok-signer"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [43, 35]
stars: 8
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-10T15:46:37Z"
lastCommitAt: "2026-12-15T16:59:23Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 88
undervaluedScore: 54
maintainers: ["nglmercer", "devin-ai-integration[bot]", "MousaXD"]
openGraphImageUrl: "https://opengraph.githubassets.com/da7e083ed9d7528742218f1e2b081a6ff729a224a2be7240f403312055993726/nglmercer/tiktok-signer"
---

# tiktok-signer

Self-hosted TikTok LIVE transport written in Rust. **No browser anywhere:** signing runs the
real `webmssdk` bundle under a synthetic environment, and every step — listing live channels,
resolving a room, reading metadata and gifts, and bootstrapping the transport — works without
Wry, WebKit, or a display.

**Primary objective:** replace the proprietary sign server with a reproducible headless signing
path. That is now the only path; the WebView oracle has been removed.

## Java SDK

The [Java 17+ SDK](https://github.com/nglmercer/tiktok-signer/blob/HEAD/sdk/java/README.md) supports broker-backed LIVE event streaming and confirmed
HTTP-only presence monitoring, with optional Rust JNI signing. Build and test it with
`cd sdk/java && ./gradlew build` (JDK 21+ for the full build).
