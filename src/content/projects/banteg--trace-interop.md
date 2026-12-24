---
repo: "banteg/trace-interop"
name: "trace-interop"
description: "Cross-client tests and compatibility reports for standardizing Ethereum’s trace APIs."
readmeQualityOk: true
url: "https://github.com/banteg/trace-interop"
homepage: "https://trace.banteg.xyz"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-21T16:07:28Z"
lastCommitAt: "2026-12-24T10:49:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 61
maintainers: ["banteg"]
openGraphImageUrl: "https://opengraph.githubassets.com/50e8328787a22403c3118625e29aa8236458139721b9d17672207e7c323ca0cd/banteg/trace-interop"
---

# trace-interop

Reproducible evidence for a proposed Ethereum `trace_*` specification, with per-client change reports.

Each bar shows the decisions a development build agrees on with stable, those it agrees on alone, where it differs and what remains unmeasured. Scores show gains and losses since the previous capture of the same channel. A dash means there is no measured release. See [progress by client](https://github.com/banteg/trace-interop/blob/HEAD/reports/README.md#progress) and [which decisions changed](https://github.com/banteg/trace-interop/blob/HEAD/reports/changes.md).

**[December 23 release check](https://github.com/banteg/trace-interop/blob/HEAD/evidence/2026-12-23/eval/README.md)** · Geth v1.17.12 and Erigon v3.9.0 each agree on all 33 measured decisions and pass all 26 [upstream fixtures](https://github.com/banteg/trace-interop/blob/HEAD/reports/fixtures.md). Geth is the first stable reference build in the tracker. The [draft](https://github.com/ethereum/execution-apis/pull/895) remains under review.
