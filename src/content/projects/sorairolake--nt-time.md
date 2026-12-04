---
repo: "sorairolake/nt-time"
name: "nt-time"
description: "A Windows file time library for Rust"
readmeQualityOk: true
url: "https://github.com/sorairolake/nt-time"
homepage: "https://docs.rs/nt-time"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["date", "rust", "time", "windows", "rust-library", "rust-lang", "datetime"]
stars: 13
forks: 3
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-03-19T08:21:50Z"
lastCommitAt: "2026-12-04T19:53:24Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 74
maintainers: ["sorairolake", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5aed8e3c2c6aad4185b6141be64c3219549e213f1325bf4da3581ba9be786b3e/sorairolake/nt-time"
discussionCount: 1
---

# nt-time

**nt-time** is a [Windows file time] library for [Rust].

A Windows file time is a 64-bit unsigned integer value that represents the
number of 100-nanosecond intervals that have elapsed since "1601-01-01 00:00:00
UTC", and is used for timestamps in technologies such as [NTFS], [SMB], or
[7z]. Windows uses a file time to record when an application creates, accesses,
or writes to a file.

## Usage

Run the following command in your project directory:

```sh
cargo add nt-time
```

### Crate features

#### `dos-date-time`

Enables the [`dos-date-time`] crate. This is enabled by default.

#### `jiff`

Enables the [`jiff`] crate.

#### `large-dates`

Enables the `large-dates` feature of the [`time`] crate.

#### `rand`

Enables the [`rand`] crate.

#### `serde`

Enables the [`serde`] crate.

#### `serde-human-readable`

Allows Serde representations to use a human-readable format. This implicitly
enables the `serde` feature.

#### `std`

Enables features that depend on the standard library. This is enabled by
default.

### `no_std` support

This supports `no_std` mode. Disables the `default` feature to enable this.
