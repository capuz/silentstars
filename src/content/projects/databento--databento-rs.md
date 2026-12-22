---
repo: "databento/databento-rs"
name: "databento-rs"
description: "The official Rust client library for Databento"
readmeQualityOk: true
url: "https://github.com/databento/databento-rs"
homepage: "https://databento.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["async", "databento", "historical-data", "http", "market-data", "real-time", "tcp", "tick-data"]
stars: 111
forks: 20
openIssues: 0
closedIssues: 11
watchers: 9
contributors: 8
recentReleases: 0
createdAt: "2023-06-13T20:29:52Z"
lastCommitAt: "2026-12-22T20:20:48Z"
lastReleaseAt: "2024-03-01T21:36:00Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 46
maintainers: ["threecgreen", "siddha25", "nmacholl"]
openGraphImageUrl: "https://opengraph.githubassets.com/b88101327c01c0c8eaa8bf2cf6994a476360d8b3fd2cfb78b3b657fe188443f6/databento/databento-rs"
---

# databento-rs

The official Rust client library for [Databento](https://databento.com).
Key features include:

- Licensed distributor of market data from [70+ markets](https://databento.com/venues).
- Fast, lightweight access to both live and historical data.
- [Multiple schemas](https://databento.com/docs/schemas) such as MBO, MBP, top of book, OHLCV, last sale, and more.
- [Fully normalized](https://databento.com/docs/conventions/normalization?lang=rust), i.e. identical message schemas for live and historical data, across multiple asset classes.
- Mappings between different symbology systems, including [smart symbology](https://databento.com/docs/conventions/symbology?lang=rust) for futures rollovers.
- [Point-in-time](https://databento.com/docs/schemas/instrument-definitions) instrument definitions, free of look-ahead bias and retroactive adjustments.
- Reads and stores market data in an extremely efficient file format using [Databento Binary Encoding](https://databento.com/docs/conventions/databento-binary-encoding).
- [PTP timestamps](https://databento.com/docs/conventions/common-fields-enums-types#timestamps) with sub-microsecond synchronization across venues.
