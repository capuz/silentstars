---
repo: "ton-community/tlb-runtime"
name: "tlb-runtime"
description: "TL‑B Runtime is a library for parsing and (de)serializing binary data according to formal schemas"
readmeQualityOk: true
url: "https://github.com/ton-community/tlb-runtime"
homepage: "https://npmjs.com/package/@ton-community/tlb-runtime"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["abi", "tl-b", "ton", "tlb", "tlb-simulator", "tlb-runtime", "schema"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 2
createdAt: "2025-08-25T14:55:15Z"
lastCommitAt: "2026-12-05T12:26:31Z"
lastReleaseAt: "2026-12-02T18:08:49Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 59
maintainers: ["1IxI1", "Danil42Russia", "ilyar"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2d26cf2ff8ab268f0132eb6530a00a4e5fc597e2d975af99fbb796e67305cc2/ton-community/tlb-runtime"
---

# TL-B Runtime

TL‑B Runtime is a library for parsing and (de)serializing data according to [TL‑B schemas](https://docs.ton.org/v3/documentation/data-formats/tlb/tl-b-language), enabling programmatic work with binary structures and [Cell & Bag of Cells (BoC)](https://docs.ton.org/v3/documentation/data-formats/tlb/cell-boc)

## Quick Start

```bash
npm install @ton-community/tlb-runtime
```

## Usage

For new code, use `runtimeBy(schema)` and `decodeCell(schema, cell)` or `runtime.decodeCell(cell)`. The deprecated schema factory `parseTLB` uses the previous schema compiler to preserve its built-in types and normalized field names. A runtime created this way keeps that compiler when switching between TL-B schemas. The previous names `parseTLB`, `parseCell` and `runtime.parseCell` remain available with deprecation annotations. Use `TypedCell` for decoded records and `DecodedCell` for field values in place of the deprecated `ParsedCell` type.
