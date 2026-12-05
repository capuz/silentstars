---
repo: "archetech/archon"
name: "archon"
description: "Full stack decentralized identity platform and reference implementation for the did:cid DID method"
readmeQualityOk: true
url: "https://github.com/archetech/archon"
homepage: "http://archetech.com/archon/"
language: "TypeScript"
languages: ["TypeScript", "Lean"]
languagePcts: [57, 24]
topics: ["agents", "credentials", "decentralized", "did", "encryption", "identity", "lightning", "reputation", "btc", "ipfs"]
stars: 9
forks: 6
openIssues: 56
closedIssues: 460
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-01-08T19:03:41Z"
lastCommitAt: "2026-12-05T19:15:26Z"
lastReleaseAt: "2026-06-26T16:13:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 80
maintainers: ["macterra", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a78b091886c686772d9537dae73698da8aa42ba59ecc4b2e2091f8dc5276ce7/archetech/archon"
discussionCount: 15
---

# Archon

Archon is a peer-to-peer decentralized identity platform built on the W3C **DID (Decentralized Identifier)** standard, and the reference implementation of `did:cid`, a [**DIF-recommended** DID method](https://github.com/decentralized-identity/did-methods/tree/main/dif-recommended). It lets anyone create, control, and resolve self-sovereign identities without a central authority — and without paying per-operation fees for routine use.

The protocol separates **DID creation** from **DID updates**: creation is instant and free, since a DID is derived from the content-address (CID) of its initial document in IPFS; updates are anchored to one or more pluggable registries (Hyperswarm for gossip-based propagation, Bitcoin mainnet/signet/testnet4 for blockchain-anchored consensus, with room for more). This split gives Archon the unusual combination of zero-cost identity creation with cryptographically verifiable, consensus-driven history.

An Archon node is a small constellation of interoperating microservices that you can run yourself in Docker:
