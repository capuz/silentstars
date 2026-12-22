---
repo: "catid/wirehair"
name: "wirehair"
description: "Wirehair : O(N) Fountain Code for Large Data"
readmeQualityOk: true
url: "https://github.com/catid/wirehair"
homepage: "https://purrfec.com/#wirehair"
language: "C++"
languages: ["C++"]
languagePcts: [66]
stars: 398
forks: 75
openIssues: 7
closedIssues: 20
watchers: 26
contributors: 15
recentReleases: 0
createdAt: "2012-02-02T21:55:49Z"
lastCommitAt: "2026-12-22T20:12:21Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 36
maintainers: ["catid"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a279bf48f2ec94f9d13a3f45a5a35d1db26ff6541b969656a55349c52422754/catid/wirehair"
---

# <img src="https://raw.githubusercontent.com/catid/wirehair/HEAD/docs/logo.svg" alt="Wirehair logo" width="64" height="64" align="absmiddle">&nbsp; Wirehair — Rateless Fountain Codes

When packets drop over Wi-Fi, cellular, multicast, or long-delay satellite links, waiting on retransmissions stalls delivery — while fixed-rate Reed–Solomon codes force you to pick a loss budget up front and cap block counts at `255` packets.

**Wirehair** turns any message of `K` packets (`2`–`262,144` packets, `7 B`–`64 MiB` each) into an on-demand fountain of interchangeable repair packets. Receivers reconstruct the exact original message as soon as *any* `K` independent packets arrive in any order — implemented in zero-allocation C99/C++20 (`SIMD`-accelerated across x86-64, ARM64 for servers/iOS/Android/Raspberry Pi, and freestanding WebAssembly `SIMD128`) with Rust, Go, Python, and WebAssembly bindings.
