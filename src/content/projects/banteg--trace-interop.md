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
lastCommitAt: "2026-12-05T19:40:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 61
maintainers: ["banteg"]
openGraphImageUrl: "https://opengraph.githubassets.com/50e8328787a22403c3118625e29aa8236458139721b9d17672207e7c323ca0cd/banteg/trace-interop"
---

# trace-interop

Reproducible evidence for a proposed Ethereum `trace_*` specification, with per-client change reports.

Each bar is one client's development build across every decision in the ledger, regenerated with each capture. See [progress by client](https://github.com/banteg/trace-interop/blob/HEAD/reports/README.md#progress) for the counts, trend and definitions.

## Why this exists

Several Ethereum clients expose the Parity `trace_*` methods, but the same request can mean different things or return different shapes. Tracing tools carry client-specific workarounds, and maintainers have no shared contract to test against.

The [execution-apis standardization discussion (#890)](https://github.com/ethereum/execution-apis/issues/890) needs a concrete proposal and a clear view of its impact on each client. This repository supplies the draft specification, runnable cases on every client, and reports that explain **what would change, why, and where to look in the code**. Observed behavior stays separate from recommended changes, and the draft remains a proposal for review.
