---
repo: "LJ-XRPL/challenger"
name: "challenger"
description: "Experimental Rust implementation of the XRP Ledger server: crypto, codec, SHAMap, peer overlay, consensus, transaction engine and a validator with a telemetry dashboard. Locally verified; not proven against mainnet or testnet."
readmeQualityOk: true
url: "https://github.com/LJ-XRPL/challenger"
homepage: "https://challenger.lukejudges.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["blockchain", "consensus", "rust", "xrp-ledger", "xrpl", "light-client", "mcp", "model-context-protocol", "rippled", "validator"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-28T06:04:25Z"
lastCommitAt: "2026-12-03T02:58:19Z"
lastReleaseAt: "2026-11-29T19:04:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 59
maintainers: ["LJ-XRPL", "maxthefrenchguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/80d54fc376e1042bd77cf96c0905ccc28a382d536d0ca5425e94a262480188ad/LJ-XRPL/challenger"
---

# Challenger

A Rust implementation of the XRP Ledger validator server, written against [`rippled`](https://github.com/XRPLF/rippled) as the reference: cryptography, the binary codec, SHAMap, a node store, the peer protocol, consensus, the transaction engine, the Bonneville flat-state engine, the Pitwall differential execution oracle, and the `challenger` validator binary that ties them together.

> **Status: experimental alpha — not externally audited and not ready for production Mainnet keys or real funds.**
> See [SECURITY.md](https://github.com/LJ-XRPL/challenger/blob/HEAD/SECURITY.md) for security boundaries and [docs/STATUS.md](https://github.com/LJ-XRPL/challenger/blob/HEAD/docs/STATUS.md) for the single source of truth on what is verified offline in this repository (workspace tests, `rippled` vectors, 136 E2E tests, and 62 committed [`xrpl-pitwall`](https://github.com/LJ-XRPL/challenger/blob/HEAD/tools/xrpl-pitwall/README.md) golden fixtures including 10 Mainnet) versus open gaps.

## Try it

You need a stable Rust toolchain and `bash`.

```bash
git clone https://github.com/LJ-XRPL/challenger
cd challenger
./scripts/one-click-validator.sh
```
