---
repo: "brunoerg/exnode"
name: "exnode"
description: "A Bitcoin full-node written in Elixir"
readmeQualityOk: true
url: "https://github.com/brunoerg/exnode"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [93]
stars: 13
forks: 3
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-12T12:06:33Z"
lastCommitAt: "2026-12-28T14:31:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 47
maintainers: ["brunoerg", "jurraca"]
openGraphImageUrl: "https://opengraph.githubassets.com/56caacc70f7b7b87d205295349e7de7adf27905e250c2cc3ac8f7340c5deb3a6/brunoerg/exnode"
---

# exnode

A Bitcoin full node written in Elixir/OTP.

> **Status: experimental. Do not use it as production ready.**

## How it works

### Processes

The node is an OTP supervision tree. Each part is its own BEAM process (or
group of processes) with its own restart policy:

```
Node (rest_for_one)
├─ Shadow.Monitor         optional: Core's engine in a separate OS process, cross-checks every block
├─ Headers                header tree, proof of work, headers presync (anti-DoS)
├─ ScriptExec             shared native script workers for blocks and the mempool
├─ ChainState             the only writer of the archive; picks the best chain, connects and disconnects blocks
├─ Relay                  MempoolVerify, Mempool (cluster mempool), TxRelay
├─ P2P                    AddrMan, SyncState, BlockDownload, BlockServing,
│                         HighBandwidth, Connman + one process per peer, optional Listener
└─ Services               BIP158 filter index, scripthash index, JSON-RPC, Esplora REST
```
