---
repo: "nuthatch-org/nuthatch"
name: "nuthatch"
description: "Be your own indexer. One Rust binary, one command, live indexed API in under two minutes. No mandatory third-party data dependency."
readmeQualityOk: true
url: "https://github.com/nuthatch-org/nuthatch"
homepage: "https://nuthatch-indexer.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["blockchain-indexer", "datafusion", "ethereum", "evm", "indexer", "mcp", "mcp-server", "parquet", "rust", "self-hosted"]
stars: 9
forks: 5
openIssues: 16
closedIssues: 1352
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-07-14T09:22:54Z"
lastCommitAt: "2026-12-05T12:00:47Z"
lastReleaseAt: "2026-07-22T17:50:47Z"
status: "thriving"
tags: ["solo_builder", "funded", "fork_magnet"]
healthScore: 100
undervaluedScore: 63
maintainers: ["cargopete"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c73c0c5f4cbe0054b42628c083486c79ad71fc056212fe28e871d7ac9d0742f/nuthatch-org/nuthatch"
fundingLinks: ["GITHUB:https://github.com/cargopete"]
discussionCount: 4
---

# nuthatch

> **Turn an EVM contract's history into a local SQL database.** One Rust binary, no Postgres, no
> subgraph to write, and an MCP server built in.

· Website: [nuthatch-indexer.com](https://nuthatch-indexer.com)

**Measured** on one contract and range, each tool from an empty directory along its own quickstart
(WETH, 1,000 blocks, 49,354 logs, one keyless RPC; method and caveats in the
[comparison](https://github.com/nuthatch-org/nuthatch/blob/HEAD/docs/comparison-time-to-first-query.md), 17 November 2026, nuthatch 5.22.0):

| | nuthatch | Ponder 0.18.9 | Envio 3.15.0 | graph-node 0.45.0 |
|---|---|---|---|---|
| Range indexed | **16.0 s** | 216 s | 216 s | 567 s |
| Code or config typed | none | about 110 lines | 5 lines | 2 lines |
| Time to first query | 1.0 s | 2.9 s | 26 s | 189 s |
