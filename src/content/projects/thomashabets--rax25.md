---
repo: "ThomasHabets/rax25"
name: "rax25"
description: "AX.25 connected mode implementation"
readmeQualityOk: true
url: "https://github.com/ThomasHabets/rax25"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2024-08-27T20:26:16Z"
lastCommitAt: "2026-12-07T12:37:48Z"
lastReleaseAt: "2026-12-06T13:15:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 76
maintainers: ["ThomasHabets", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd5b81727f1e4c613d9e3dce2374c33ddc87417c65702b3afd0a36c364e01a2a/ThomasHabets/rax25"
---

# rax25

Rust library for AX.25 connected mode.

* <https://github.com/ThomasHabets/rax25>
* <https://blog.habets.se/2026/12/The-complete-AX.25-stack.html>

## Status

* Seem to be working well.
* Both 8 and 128 modulus supported.
* Basic REJ retransmission is supported.
* Negotiated single- and multi-frame SREJ, with per-connection opt-out.
* Segmentation: not implemented.
* The sync API is not great.

Interoperability with linux kernel stack is lightly tested on every
push to github.

## Technical details

Library operations return `rax25::Result<T>` with a typed `rax25::Error`.
Callers can match error variants and inspect wrapped causes through
`std::error::Error::source`. The examples use `anyhow` for application-level
error reporting; it is not a library dependency.

Connection APIs use `Callsign` for station identity (callsign plus SSID).
`Callsign::new("m0qqq-0")` canonicalizes to `M0QQQ`; equality and hashing
ignore textual case and an explicit zero SSID. Wire addresses use `Addr`,
which combines a `Callsign` with frame-specific `AddrFlags`.
Use `callsign.with_flags(flags)` or `Addr::from(callsign)` to build one,
and `addr.callsign()` to access its identity without flags.
