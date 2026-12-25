---
repo: "ValidatorsDAO/solana-stream"
name: "solana-stream"
description: "Solana Stream SDK"
readmeQualityOk: true
url: "https://github.com/ValidatorsDAO/solana-stream"
homepage: "https://www.npmjs.com/package/@validators-dao/solana-stream-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["blockchain", "geyser", "geyser-plugin", "grpc", "http2", "quic", "rpc", "shreds", "shredstream", "solana"]
stars: 44
forks: 8
openIssues: 4
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2025-05-29T09:56:37Z"
lastCommitAt: "2026-12-25T10:55:33Z"
lastReleaseAt: "2026-12-24T16:36:05Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 91
undervaluedScore: 61
maintainers: ["KishiTheMechanic", "POPPIN-FUMI"]
openGraphImageUrl: "https://opengraph.githubassets.com/202ae65e3b18195d22cc45b3024f06abc73b0f857bc313e19faf24f7033d9605/ValidatorsDAO/solana-stream"
---

# Solana Stream SDK

**Real-time Solana data for Rust and TypeScript.**

Build indexers, monitors, and event-driven applications with **Geyser gRPC**, **Shreds gRPC**, or **UDP Shreds**. One open-source repository with SDKs, working clients, and protocol migration guides.

[Choose a stream](#choose-your-stream) · [Quick start](#quick-start) · [Documentation](#documentation) · [Releases](#versions-and-compatibility)

## Choose your stream

| Stream | Best for | Language | Working example |
| --- | --- | --- | --- |
| **Geyser gRPC** | Structured transactions, accounts, slots, and blocks with server-side filters and resilient subscriptions | Rust / TypeScript | [Rust](https://github.com/ValidatorsDAO/solana-stream/blob/HEAD/client/geyser-rs/README.md) · [TypeScript](https://github.com/ValidatorsDAO/solana-stream/blob/HEAD/client/geyser-ts/README.md) |
| **Shreds gRPC** | Receiving and decoding shred-derived entries over a gRPC connection | Rust / TypeScript | [Rust](https://github.com/ValidatorsDAO/solana-stream/blob/HEAD/client/shreds-rs/README.md) · [TypeScript](https://github.com/ValidatorsDAO/solana-stream/blob/HEAD/client/shreds-ts/README.md) |
