---
repo: "acking-you/proxy-everything"
name: "proxy-everything"
description: "For learning"
readmeQualityOk: true
url: "https://github.com/acking-you/proxy-everything"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 6
forks: 0
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 18
recentReleases: 0
createdAt: "2023-12-16T16:50:47Z"
lastCommitAt: "2026-12-16T14:46:16Z"
lastReleaseAt: "2025-12-26T18:39:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 74
maintainers: ["acking-you"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e595604532eff0fda7f0f0e974963c6e8a5462cca787e775cd8832de40fe3e9/acking-you/proxy-everything"
---

# CipherRelay（密流）

A self-hosted encrypted proxy: a Rust server, a local HTTP/HTTPS/SOCKS5 client
and a Flutter app for Windows, macOS, Linux, Android and iOS. The repository
and binaries keep their `proxy-everything` names; protocols and application
identifiers stay compatible.

```
App ─► local client (HTTP · SOCKS5 · TUN) ══ encrypted, over TCP or QUIC ══► server ─► Internet
                                                                               └─► relay ─► …
```
