---
repo: "SchmidtDSE/geo-query"
name: "geo-query"
description: "Duckdb-based MCP server for datasets"
readmeQualityOk: true
url: "https://github.com/SchmidtDSE/geo-query"
homepage: "https://schmidtdse.github.io/geo-query/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 22
forks: 3
openIssues: 14
closedIssues: 205
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-12-24T02:46:27Z"
lastCommitAt: "2026-12-29T22:49:32Z"
lastReleaseAt: "2026-05-03T03:49:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 65
maintainers: ["cboettig"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b70fa38b2b04bf34eb60094d0a16b2aaa6e9d106ac0d350c16d15a828ea21d4/SchmidtDSE/geo-query"
discussionCount: 1
---

# geo-query

**[Documentation](https://schmidtdse.github.io/geo-query/)** · **[The bigger picture](https://schmidtdse.github.io/geo-query/guide/vision)**

An open [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that connects AI agents to cloud-native data. It confines the agent to validated cloud-native engines, so it queries terabyte-scale data over S3 without downloading it, misreading it, or silently failing at scale. The agent finds datasets and their schemas in [STAC](https://stacspec.org/) metadata through its own catalog tool, and the server's guidance has it use those paths as published. Today it serves SQL over Parquet via DuckDB with H3 spatial indexing; see the [roadmap](https://schmidtdse.github.io/geo-query/guide/roadmap) for geospatial arrays and hardware-accelerated engines.
