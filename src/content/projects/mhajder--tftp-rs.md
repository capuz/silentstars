---
repo: "mhajder/tftp-rs"
name: "tftp-rs"
description: "TFTP server with a live TUI dashboard (Rust, tokio): downloads and uploads with blksize, tsize, timeout and windowsize negotiation (RFC 2347-2349, 7440), netascii, subdirectories and an optional HTTP file browser. Embeddable as a library; interface pinning, upload and transfer limits, read- or write-only modes."
readmeQualityOk: true
url: "https://github.com/mhajder/tftp-rs"
homepage: "https://crates.io/crates/tftp-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli", "file-transfer", "http-server", "networking", "rust", "tftp", "tftp-server", "tui", "async", "network-engineering"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-02-13T16:52:04Z"
lastCommitAt: "2026-11-29T12:23:20Z"
lastReleaseAt: "2026-11-09T12:39:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 82
maintainers: ["mhajder", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1157294892/7c9279c9-3f7f-43e0-b358-5529558ccc97"
---

# tftp-rs

**A fast, single-binary TFTP server with a live terminal dashboard, also usable as an embeddable async library**

[Installation](https://github.com/mhajder/tftp-rs#-installation) · [Usage](https://github.com/mhajder/tftp-rs#-usage) · [Library](https://github.com/mhajder/tftp-rs#-library) · [Architecture](https://github.com/mhajder/tftp-rs#-architecture) · [Contributing](https://github.com/mhajder/tftp-rs#-contributing)

tftp-rs is an embeddable asynchronous TFTP server and a companion TUI binary. It
implements the TFTP protocol from scratch with full support for both Read
(RRQ) and Write (WRQ) operations, RFC option negotiation (blksize, timeout,
tsize, windowsize), netascii mode, and an optional HTTP file server. It is
built for the everyday network-engineering job of pushing firmware and configs
to switches, routers and PXE clients, and showing you exactly what is happening
while it does.
