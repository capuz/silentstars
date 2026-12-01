---
repo: "LJ-XRPL/challenger"
name: "challenger"
description: "Experimental Rust implementation of the XRP Ledger server: crypto, codec, SHAMap, peer overlay, consensus, transaction engine and a validator with a telemetry dashboard. Locally verified; not proven against mainnet or testnet."
readmeQualityOk: true
url: "https://github.com/LJ-XRPL/challenger"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["blockchain", "consensus", "rust", "xrp-ledger", "xrpl"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-28T06:04:25Z"
lastCommitAt: "2026-12-01T12:01:15Z"
lastReleaseAt: "2026-11-29T19:04:11Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["LJ-XRPL"]
openGraphImageUrl: "https://opengraph.githubassets.com/a65e4e82450e6c8067b9a0394bff745840b70eea8f77e1643eada11d3b80a2cb/LJ-XRPL/challenger"
---

# Challenger

A Rust implementation of the XRP Ledger validator server, written against [`rippled`](https://github.com/XRPLF/rippled) as the reference: cryptography, the binary codec, SHAMap, a node store, the peer protocol, consensus, the transaction engine, the Bonneville flat-state engine, the Pitwall differential execution oracle, and the `challenger` validator binary that ties them together.

> **Status: active alpha — running live on XRPL Devnet and Mainnet, not yet externally audited.**
> Challenger has followed live XRPL Devnet (`xrpld-3.5.0-rc6`, 6,500+ contiguous ledgers over mutual TLS with 5/5 UNL agreement and `1–13 ms` closes) and **XRPL Mainnet** (running live on Mainnet P2P + 50 consecutive Mainnet ledgers / 2,185 real transactions verified **100.00% byte-for-byte** on `TER`, `TxMeta`, and post-state SLEs against `rippled` via [`xrpl-pitwall`](https://github.com/LJ-XRPL/challenger/blob/HEAD/tools/xrpl-pitwall/README.md)). It has **not** yet had an external security audit; see [docs/STATUS.md](https://github.com/LJ-XRPL/challenger/blob/HEAD/docs/STATUS.md) for exact verification scope and remaining items.

## Try it

You need a stable Rust toolchain and `bash`.
