---
repo: "geanlabs/gean"
name: "gean"
description: "Ethereum consensus client in Go, built for the post-quantum beacon chain"
readmeQualityOk: true
url: "https://github.com/geanlabs/gean"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["beacon-chain", "ethereum", "ethereum-consensus-client", "golang", "post-quantum-security", "lean-ethereum"]
stars: 181
forks: 14
openIssues: 0
closedIssues: 205
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2026-01-17T16:41:10Z"
lastCommitAt: "2026-12-27T12:40:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 39
maintainers: ["devylongs", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/210933463e5973656393bf01aca3b574ac1931491f465c853e2befd0a698be3e/geanlabs/gean"
---

# gean: Ethereum consensus client

An open-source Ethereum consensus client, written in Go and maintained by [geanlabs](https://geanlabs.com).

[Documentation](#documentation)

> **Warning**
>
> gean is for test networks only. Do not run validators with it on mainnet, or give it keys that hold real ETH.

## Overview

gean is:

- A beacon node and a validator client in one program, for the Fulu, Gloas and Heze forks and for Izar, the
  post-quantum one.
- Able to run [lean Ethereum](https://github.com/geanlabs/gean/blob/HEAD/docs/lean.md) too, a small chain with post-quantum signatures only.
- Built on the standard interfaces: the [Beacon API](https://github.com/ethereum/beacon-APIs), the Engine API,
  checkpoint sync and Prometheus metrics.
- Tested on each change with the official tests of the consensus specs.
- Tested every night in networks with Prysm, Lighthouse, Teku, Lodestar, Nimbus, ethlambda and Silver, on top of
  Geth, Nethermind, Besu, Reth, Erigon and ethrex, and on real blocks of mainnet and Hoodi. Its chain rules are
  fuzzed.
- Fully open-source, under the MIT license.
