---
repo: "RingsNetwork/rings"
name: "rings"
description: "Rings is a browser-native, structured peer-to-peer network: browser tabs and native daemons find each other by DID and talk over WebRTC, routed by a Chord DHT."
readmeQualityOk: true
url: "https://github.com/RingsNetwork/rings"
homepage: "https://rings.rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["webrtc", "p2p", "dht", "dht-network", "p2p-network", "end-to-end-encryption", "peer-to-peer", "browser", "chord", "did"]
stars: 223
forks: 24
openIssues: 15
closedIssues: 424
watchers: 11
contributors: 9
recentReleases: 0
createdAt: "2021-12-29T10:01:12Z"
lastCommitAt: "2026-12-12T18:49:16Z"
lastReleaseAt: "2023-11-30T06:16:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 43
maintainers: ["RyanKung"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d5a5b9ed2e9088fb1a78ae9a2cf2b04b8b9d652e05b74975c4856c5a95bd371/RingsNetwork/rings"
fundingLinks: ["GITHUB:https://github.com/RingsNetwork"]
discussionCount: 5
---

# Rings Network

**A peer-to-peer network for the sovereign age.**

Rings is a structured peer-to-peer network that runs natively and in the browser. Browser
tabs and native daemons join a unified Chord DHT overlay, address each other by DIDs, and
communicate over direct WebRTC datachannels with no application server in the data path.

## Why Rings

- **A browser tab is a full peer.** It joins the DHT, routes and stores for others, and
  connects browser to browser, with no light client or gateway in between.
- **Privacy is built in.** Onion loops with zero-idle-cover burst shaping and pinned entry
  guards run natively and in the browser; the [hosted console](https://rings.rs/#node) browses
  the web through them from a tab.
- **Wallet keys are identities.** secp256k1 (MetaMask), ed25519 (Phantom), WebCrypto P-256,
  bip137, BLS12-381, ML-DSA-44, and SLH-DSA-SHA2-128s keys share one overlay.
- **Protocols are pure state machines.** A protocol owns a namespace; its IO runs in a shell
  that stays isolated within that namespace.
