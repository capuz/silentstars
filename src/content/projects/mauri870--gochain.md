---
repo: "mauri870/gochain"
name: "gochain"
description: "A simple Blockchain implementation in Go"
readmeQualityOk: true
url: "https://github.com/mauri870/gochain"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["blockchain", "go", "golang"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2017-03-06T02:38:41Z"
lastCommitAt: "2026-12-27T12:47:27Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 47
maintainers: ["mauri870"]
openGraphImageUrl: "https://opengraph.githubassets.com/27e390edfb8c7887c12114711c98dbb09d13d5a26ec6553eb2cec0905835ff75/mauri870/gochain"
---

A simple Blockchain implementation in Go

> A blockchain – originally block chain – is a distributed database that maintains a continuously growing list of ordered records called blocks. Each block contains a timestamp and a link to a previous block. By design, blockchains are inherently resistant to modification of the data — once recorded, the data in a block cannot be altered retroactively. Blockchains are "an open, distributed ledger that can record transactions between two parties efficiently and in a verifiable and permanent way. The ledger itself can also be programmed to trigger transactions automatically." [Wikipedia](https://en.wikipedia.org/wiki/Blockchain_(database))

This is a project for learning how a blockchain works. The chain is kept in memory, and nodes synchronize with their peers.

- [x] A HTTP API for showing and inserting blocks and peers
- [x] Blocks linked by hash, and validation of a whole chain
- [x] Proof of work
- [x] Peer-to-peer synchronization
- [x] Signed transactions
