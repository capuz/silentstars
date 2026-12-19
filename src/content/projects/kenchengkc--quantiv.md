---
repo: "kenchengkc/quantiv"
name: "quantiv"
description: "Quantiv is a modern web platform for options traders to instantly see market‑implied moves before earnings. It computes expected moves from live options chains, with a clean dashboard, historical comparisons, and shareable insights, all to help traders act with precision and speed."
readmeQualityOk: true
url: "https://github.com/kenchengkc/quantiv"
homepage: "https://usequantiv.com"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [74, 22]
stars: 6
forks: 0
openIssues: 3
closedIssues: 138
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-09T06:40:43Z"
lastCommitAt: "2026-12-19T09:34:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 83
maintainers: ["actions-user", "kenchengkc", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca2886600bba61bf9e454760336e1c60fedd0f222c1b7b9104018dc75787cacd/kenchengkc/quantiv"
---

# Quantiv

Use Quantiv to look up earnings dates for U.S. stocks. Pick a company to see how much its stock moved after past reports and how much it might move after the next one. [Open the earnings calendar](https://usequantiv.com)

## Can a simpler forecast close the gap?

On 7,592 historical earnings events, Quantiv reduced mean absolute error by **17.70%** against the original benchmarks. After fitting one multiplier per benchmark and lead time on earlier data, the advantage fell to **4.62%**. The clearest remaining improvement was on forecasts without usable options quotes.

Replay the comparison from the repository root with Python 3.11. It runs offline using the standard library.

```bash
python3 -m research.earnings_benchmark
```

This exploratory analysis reuses the October 2026 test period. The command recomputes scores and uncertainty from aggregate errors. [Read the study, inspect the exclusions and verify the original archive](https://github.com/kenchengkc/quantiv/blob/HEAD/docs/PAIRED_BENCHMARKS.md).
