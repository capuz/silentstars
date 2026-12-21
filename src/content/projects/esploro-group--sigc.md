---
repo: "esploro-group/sigc"
name: "sigc"
description: "The quant's compiler: write an alpha idea in a small signal language, then backtest it and run it in production on the same Rust runtime."
readmeQualityOk: true
url: "https://github.com/esploro-group/sigc"
homepage: "https://sigc.esploro.group"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["compiler", "rust", "alpha-research", "domain-specific-language", "quantitative-finance", "trading-strategies", "esploro", "algorithmic-trading", "backtesting", "language-server"]
stars: 12
forks: 12
openIssues: 74
closedIssues: 22
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2025-11-21T15:12:06Z"
lastCommitAt: "2026-12-21T11:02:56Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 68
undervaluedScore: 77
maintainers: ["dipankar", "mario4tier", "hunkyukang"]
openGraphImageUrl: "https://opengraph.githubassets.com/3896dbb0d1f37ac23dbb147ac6869e055bcacc6ea19f2b3ee7dfbc049eb4c8d1/esploro-group/sigc"
discussionCount: 5
---

A typed signal language and Rust runtime for cross-sectional strategies. The compiler rejects signals that read future bars, and each backtest reports how much of its Sharpe ratio survives multiple testing.

---

## Why sigc

Most signal research lives in notebooks, where a misaligned index or a `shift(-1)` can leak the future into a backtest without anyone noticing. sigc moves that work into a small language with a compiler:

- **Look-ahead bias is a compile error.** Every operator carries how far it peeks forward in time. If an emitted signal reads a bar that would not be observable at decision time, compilation fails with the signal's name and the number of bars it leaks. The runtime keeps the same promise: time-series operators read only past bars, cross-sectional operators read only the current date's cross-section, and a test checks that changing later data never changes an earlier signal.
- **Backtests come with a statistical health check.** Each `sigc run` reports the probabilistic Sharpe ratio, a deflated Sharpe ratio for multiple testing, a Bonferroni haircut, a sign-flip permutation p-value and a minimum track record length.
