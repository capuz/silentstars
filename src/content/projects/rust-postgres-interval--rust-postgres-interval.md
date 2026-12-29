---
repo: "rust-postgres-interval/rust-postgres-interval"
name: "rust-postgres-interval"
description: "An interval datatype for rust's PostgreSQL driver."
readmeQualityOk: true
url: "https://github.com/rust-postgres-interval/rust-postgres-interval"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 9
forks: 11
openIssues: 6
closedIssues: 26
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2018-01-18T20:53:58Z"
lastCommitAt: "2026-12-29T05:37:00Z"
lastReleaseAt: "2026-04-26T22:01:50Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 53
maintainers: ["polaz"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ec08779165464f9b78398edd51f9171a574b7ba5fdf6fc8824c4870d635b1c3/rust-postgres-interval/rust-postgres-interval"
---

# Rust-Postgres-Interval
A interval type for the postgres driver.

# Contributing

There is a separate document on how to contribute to this repo [here](https://github.com/rust-postgres-interval/rust-postgres-interval/blob/HEAD/CONTRIBUTING.md)

## Overview
Rust-Postgres-Interval is dedicated datatype for the postgres interval type.

```rust
extern crate pg_interval;

use pg_interval::Interval;

fn main() {
    let interval = Interval::from_postgres(
        "1 years 1 months 1 days 1 hours"
    ).unwrap();
    let output = interval.to_iso_8601();
    assert_eq!(String::from("P1Y1M1DT1H"), output);

    let interval = Interval::from_std_duration(
        std::time::Duration::from_secs(3_661)
    ).unwrap();
    assert_eq!(Interval::new(0, 0, 3_661_000_000), interval);
}
```

## Features

Both features are on by default.

- `postgres`: `FromSql` and `ToSql` for the `postgres` driver.
- `chrono`: `Interval::from_duration` from chrono's `Duration`. Without it,
  the crate does not depend on chrono; `Interval::from_std_duration` is
  always available.
