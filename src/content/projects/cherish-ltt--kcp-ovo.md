---
repo: "cherish-ltt/kcp-ovo"
name: "kcp-ovo"
description: "A pure Rust implementation of the KCP protocol that replicates the original's functionality, with some targeted optimizations"
originalDescription: "KCP协议的纯Rust实现，复刻原版功能，且针对性做了部分优化"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cherish-ltt/kcp-ovo"
homepage: "https://crates.io/crates/kcp-ovo"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["kcp", "udp", "kcp-rust", "rust-kcp"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 27
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-01-04T08:46:53Z"
lastCommitAt: "2026-12-23T10:43:27Z"
lastReleaseAt: "2026-11-04T07:22:00Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 88
maintainers: ["Code0x15E", "cherish-ltt"]
openGraphImageUrl: "https://opengraph.githubassets.com/b132c93f9c594ac8090709ce4535918c0a70bfa5f31e64ddd447902ab6931e81/cherish-ltt/kcp-ovo"
---

> 🚀 A pure Rust implementation of the KCP protocol — a fast and reliable ARQ protocol that reduces latency by 30%-40% compared to TCP

> **Warning**
>
> **Wire format incompatibility notice**: This project's KCP packet header is **28 bytes** (the timestamp `ts` is a **64-bit `u64`**, and multi-byte fields use **big-endian** byte order). It is **incompatible** with the original C implementation `skywind3000/kcp`, which uses a **24-byte packet header** (the timestamp `ts` is **32-bit**, little-endian). It cannot interoperate directly with the original C KCP or other 24-byte header implementations; both client and server must use this library.

## 📖 Introduction

[kcp-ovo](https://github.com/cherish-ltt/kcp-ovo) is a pure Rust implementation of KCP, a fast and reliable ARQ (Automatic Repeat-reQuest) protocol. KCP is a low-latency, high-reliability transport layer protocol that can reduce latency by **30%-40%** compared to traditional TCP, and reduce maximum RTT by **three times**.
