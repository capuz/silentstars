---
repo: "Sercan0x/opeq"
name: "opeq"
description: "Quantum-resistant wallet and SDK for Solana and eight EVM networks, with Bitcoin support. Chrome extension, USB edition and npm SDK."
readmeQualityOk: true
url: "https://github.com/Sercan0x/opeq"
homepage: "https://opeq.io"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [58]
topics: ["ethereum", "post-quantum", "quantum-resistant", "sdk", "solana", "wallet", "wots", "arbitrum", "base", "bitcoin"]
stars: 10
forks: 0
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-11T16:09:59Z"
lastCommitAt: "2026-12-29T10:29:07Z"
lastReleaseAt: "2026-11-14T23:21:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 49
maintainers: ["Sercan0x"]
openGraphImageUrl: "https://opengraph.githubassets.com/6503ba13ea349eeab4b6252286bb2296914043230731638a9a8df89bca2d8ab0/Sercan0x/opeq"
discussionCount: 0
---

# opeq

Wallets built to resist quantum computers, on Solana and on Ethereum, Base, Arbitrum, Robinhood Chain, Ink, BNB Chain, Elysium and Arc, plus a Bitcoin wallet and a Bitcoin quantum vault.

Every Solana wallet today is protected by Ed25519. A large enough quantum computer running Shor's algorithm recovers an Ed25519 private key from its public key, and on Solana the address *is* the public key. opeq replaces that signature with a hash-based one whose security rests only on SHA-256, without any change to the Solana protocol. EVM addresses have the same weakness once they have sent a transaction, so on EVM networks opeq is a smart-contract account that checks the same kind of hash-based signature (with keccak256) on chain.

> **Status: mainnet beta.** The program and the wallet have been through repeated internal adversarial reviews and a full test suite, but no external audit yet. The program can still be upgraded by a single admin opeq wallet with no timelock (see below). Start with small amounts.

## What it does

The wallet runs as a Chrome extension, from a USB stick on Windows, and soon on Android. It offers:
