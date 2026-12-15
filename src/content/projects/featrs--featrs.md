---
repo: "featrs/featrs"
name: "featrs"
description: "A Polars-native feature engineering library for Rust."
readmeQualityOk: true
url: "https://github.com/featrs/featrs"
homepage: "https://crates.io/crates/featrs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["data-science", "feature-engineering", "machine-learning", "polars", "preprocessing", "rust", "scikit-learn"]
stars: 77
forks: 91
openIssues: 65
closedIssues: 241
watchers: 51
contributors: 44
recentReleases: 0
createdAt: "2026-07-06T14:00:53Z"
lastCommitAt: "2026-12-15T15:06:30Z"
lastReleaseAt: "2026-08-20T05:26:43Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 40
maintainers: ["DeathSurfing", "CustomBooch", "juanjopolo25"]
openGraphImageUrl: "https://opengraph.githubassets.com/2974bf2a042947f9e2252d1472e9291a8c11e537cb6e20f5b8fc48ce50d4d3cf/featrs/featrs"
discussionCount: 2
---

# featrs

Feature engineering library for Rust, inspired by scikit-learn.

Built on [Polars](https://pola.rs) — all transformations operate natively on `DataFrame` and preserve column names.

> **Read the write-up:** why a feature engineering API designed for NumPy arrays
> changes when it moves to named Polars columns, and what `AutoScaler` decides
> per column, is at
> [adityavikram.dev/blog/featrs-scikit-learn-for-rust](https://adityavikram.dev/blog/featrs-scikit-learn-for-rust).

## Installation

```toml
[dependencies]
featrs = "0.7"
```

## Quick start

```rust
use featrs::prelude::*;

let mut scaler = StandardScaler::new();
scaler.fit(data.clone())?;
let scaled = scaler.transform(data)?;
```
