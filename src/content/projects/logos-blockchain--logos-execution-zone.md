---
repo: "logos-blockchain/logos-execution-zone"
name: "logos-execution-zone"
description: "Home of the Logos Execution Environment (LEE) and the first Logos Execution Zone (LEZ)."
readmeQualityOk: true
url: "https://github.com/logos-blockchain/logos-execution-zone"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 25
forks: 46
openIssues: 191
closedIssues: 134
watchers: 3
contributors: 30
recentReleases: 0
createdAt: "2024-09-17T11:47:22Z"
lastCommitAt: "2026-12-11T18:55:31Z"
lastReleaseAt: "2026-09-09T21:03:22Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 65
maintainers: ["moudyellaz", "Arjentix", "Pravdyvy"]
openGraphImageUrl: "https://opengraph.githubassets.com/beae5ec2ecf44db02ba82689a0c443e298cc434331323611392749f33c51d8af/logos-blockchain/logos-execution-zone"
---

# Logos Execution Zone (LEZ)

Logos Execution Zone (LEZ) is a programmable blockchain that cleanly separates public and private state while keeping them fully interoperable. Developers can build apps that operate across transparent and privacy-preserving accounts without changing their logic. Privacy is enforced by the protocol itself through zero-knowledge proofs (ZKPs), so it is always available and automatic.

## Documentation

[The LEZ guide](https://github.com/logos-blockchain/logos-execution-zone/blob/HEAD/docs/lez-guide/src/introduction.md), built with [mdbook](https://rust-lang.github.io/mdBook/), is the place to start. It runs from what LEZ is, through using it with a wallet, writing programs for it, and integrating a client with it, to a reference and the engine internals. It describes the `v0.4.x` releases.

```bash
mdbook build docs/lez-guide
```

[The testnet tutorials](https://github.com/logos-blockchain/logos-execution-zone/blob/HEAD/docs/LEZ%20testnet%20v0.1%20tutorials/) cover wallet setup, a token transfer and Keycard against the public testnet.
