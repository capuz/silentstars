---
repo: "jzbz/dcroxide"
name: "dcroxide"
description: "A from-scratch Rust implementation of the Decred full-node daemon"
readmeQualityOk: true
url: "https://github.com/jzbz/dcroxide"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 26
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-07T12:04:15Z"
lastCommitAt: "2026-12-20T09:38:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 37
maintainers: ["jzbz"]
openGraphImageUrl: "https://opengraph.githubassets.com/289f841b0fa58e77b836f2b106fa6c5da1f058eec55d15bf675fd4781d646112/jzbz/dcroxide"
---

# dcroxide

A from-scratch Rust implementation of the Decred full-node daemon, built as a
drop-in replacement for [dcrd](https://github.com/decred/dcrd).

**Status: beta** — the full `dcrd` surface is implemented end to end, running on
mainnet, and tested across Decred's consensus, P2P, staking, mixing, mining,
and RPC workflows.

- **Parity target:** **dcrd v2.2** (unreleased upstream; pinned to `dcrd` master
  **`fb1f4b70`**, version `2.2.0-pre`, wire protocol `12`, JSON-RPC API
  `8.3.0`). `dcrd`'s behavior at the pinned commit is the specification — see
  [docs/PARITY.md](https://github.com/jzbz/dcroxide/blob/HEAD/docs/PARITY.md) for per-package parity status and deliberate
  divergences, and [docs/QUIRKS.md](https://github.com/jzbz/dcroxide/blob/HEAD/docs/QUIRKS.md) for bug-for-bug
  reproductions.
- **Validation & testing:** full mainnet and testnet3 sync from genesis,
  per-block stored-record equality against `dcrd` on mainnet, and full
  `--assumevalid=0` script-checked sync ending with `dcrd`'s exact UTXO set and
  block files.
