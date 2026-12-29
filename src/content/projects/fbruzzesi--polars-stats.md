---
repo: "FBruzzesi/polars-stats"
name: "polars-stats"
description: "Polars expression plugin that exposes `scipy.stats`-style probability distributions"
readmeQualityOk: true
url: "https://github.com/FBruzzesi/polars-stats"
homepage: "https://fbruzzesi.github.io/polars-stats/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [72, 27]
topics: ["polars", "polars-plugin", "probability-distribution", "rust", "statistics"]
stars: 58
forks: 6
openIssues: 9
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-04-26T17:53:46Z"
lastCommitAt: "2026-12-29T11:27:38Z"
lastReleaseAt: "2026-12-26T11:24:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 46
maintainers: ["FBruzzesi", "renovate[bot]", "camriddell"]
openGraphImageUrl: "https://opengraph.githubassets.com/6002d992e24d103c1dea946ad19b0029d49fdd5257ca8d99f5247ee8d55cf58a/FBruzzesi/polars-stats"
discussionCount: 0
---

`polars-stats` is a [Polars](https://pola.rs) expression plugin that exposes
[`scipy.stats`](https://docs.scipy.org/doc/scipy/reference/stats.html)-style probability distributions natively inside
Polars expressions, with parameters that can be columns. The math runs in Rust, partly on the
[`statrs`](https://docs.rs/statrs) crate; the Python layer is a thin, typed surface of distribution classes.

* [Why](#why)
* [Quick example](#quick-example)
* [Performance](#performance)
* [Numerical accuracy](#numerical-accuracy)
* [Installation](#installation)
* [Documentation](#documentation)
* [A note on the Rust code](#a-note-on-the-rust-code)
* [Related projects](#related-projects)
* [License](#license)

## Why

Statistical work on Polars data usually means leaving Polars. `scipy.stats` already handles per-row parameters:
`stats.norm(loc=mu_array, scale=sigma_array).sf(x_array)` evaluates every element against its own distribution,
vectorised, with no Python loop. What it returns is a NumPy array rather than a `pl.Expr`, and that costs three things:
