---
repo: "DreamLab-AI/nostr-rust-forum"
name: "nostr-rust-forum"
description: "Decentralized Nostr forum — all Rust. Leptos WASM client + 5 Cloudflare Workers. Passkey auth, Solid pods, trust system, moderation, badges. 469 tests."
readmeQualityOk: true
url: "https://github.com/DreamLab-AI/nostr-rust-forum"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["bbs", "cloudflare-workers", "decentralized", "forum", "leptos", "nostr", "rust", "wasm", "did-nostr"]
stars: 16
forks: 5
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-12-11T09:35:18Z"
lastCommitAt: "2026-12-22T19:15:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 56
maintainers: ["claude", "jjohare"]
openGraphImageUrl: "https://opengraph.githubassets.com/6323c8401249fb24f34a1ac7bbf14657b357f8aeaac7ef9d13d27174fa478253/DreamLab-AI/nostr-rust-forum"
---

# nostr-rust-forum

### A Rust community kit for Nostr messaging, access control and agent governance

[Start](#quick-start) · [Architecture](#architecture) · [Governance](#signed-governance) · [Interop](#interoperability-and-deployment-profiles) · [Status](#working-status) · [Setup](https://github.com/DreamLab-AI/nostr-rust-forum/blob/HEAD/SETUP.md)

**Build a community where people and agents publish signed events under explicit access rules.** The kit supplies forum and retro browser clients, a relay, auth/pod/search/preview workers, shared libraries and operator tools. Branding, zones and deployment values belong in an operator configuration rather than a fork of the protocol implementation.

Use it for a layered community, team discussion, private messaging or a review surface for agent proposals. A signature identifies a key; roles and policy decide what that key may do. It does not by itself prove a human participated or that an approved action happened.

## Quick start

Copy the example configuration and read the setup path before provisioning infrastructure:
