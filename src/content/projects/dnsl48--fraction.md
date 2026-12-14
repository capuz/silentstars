---
repo: "dnsl48/fraction"
name: "fraction"
description: "[Rust] Lossless fractions and decimals; drop-in float replacement"
readmeQualityOk: true
url: "https://github.com/dnsl48/fraction"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["hacktoberfest"]
stars: 93
forks: 27
openIssues: 8
closedIssues: 45
watchers: 4
contributors: 19
recentReleases: 0
createdAt: "2016-01-23T23:51:27Z"
lastCommitAt: "2026-12-14T19:49:43Z"
lastReleaseAt: "2024-01-01T02:23:30Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 78
undervaluedScore: 28
maintainers: ["dnsl48", "Expyron", "amalsaidov"]
openGraphImageUrl: "https://opengraph.githubassets.com/25d2b585c16e8b9396d652448043d35fb668b4163b774ba0d016ab4dead7a8f4/dnsl48/fraction"
fundingLinks: ["GITHUB:https://github.com/dnsl48"]
---

# Fraction

Lossless fractions and decimals for Rust; an aspirational drop-in replacement for floating-point types.

## Overview

`fraction` provides:

- `Fraction`, a rational type designed for float-like arithmetic with exact values
- `Decimal`, a lossless decimal representation with explicit precision
- `DynaInt`, a dynamically growing integer for checked maths
- hashable and orderable fractions, including deterministic ordering for `NaN`
- PostgreSQL, Juniper, Serde, Unicode, and approximate maths support via features

## Install

```toml
[dependencies]
fraction = "0.17.0"
```

Enable optional integrations explicitly:

```toml
[dependencies]
fraction = { version = "0.17.0", features = ["with-postgres-support", "with-serde-support"] }
```

## Features

The `default` feature set enables the features marked **Yes** below.
