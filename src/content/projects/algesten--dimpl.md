---
repo: "algesten/dimpl"
name: "dimpl"
description: "DTLS 1.2/1.3 implementation (Sans‑IO, Sync)"
readmeQualityOk: true
url: "https://github.com/algesten/dimpl"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 27
forks: 39
openIssues: 8
closedIssues: 53
watchers: 3
contributors: 29
recentReleases: 0
createdAt: "2025-01-12T10:07:14Z"
lastCommitAt: "2026-12-27T15:29:00Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 91
undervaluedScore: 70
maintainers: ["algesten", "xnorpx", "jeremyjpj0916"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4866f5858fce256654a3c342c3700a5cb86bcdb394c66841570ff0b0b75c38a/algesten/dimpl"
---

# dimpl

dimpl — DTLS 1.2 and 1.3 implementation (Sans‑IO, Sync)

dimpl is a DTLS 1.2 and 1.3 implementation aimed at WebRTC. It is a Sans‑IO
state machine you embed into your own UDP/RTC event loop: you feed incoming
datagrams, poll for outgoing records or timers, and wire up certificate
verification and SRTP key export yourself.

## Goals
- **DTLS 1.2 and 1.3**: Implements the DTLS handshake and record layer used by WebRTC.
- **Safety**: `forbid(unsafe_code)` throughout the crate.
- **Minimal Rust‑only deps**: Uses small, well‑maintained Rust crypto crates.
- **Low overhead**: Tight control over allocations and buffers; Sans‑IO integration.

### Non‑goals
- **DTLS 1.0**
- **Async** (the crate is Sans‑IO and event‑loop agnostic)
- **no_std** (at least not without allocation)
- **RSA**
- **DHE**
