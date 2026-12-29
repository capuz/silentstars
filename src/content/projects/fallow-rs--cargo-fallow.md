---
repo: "fallow-rs/cargo-fallow"
name: "cargo-fallow"
description: "Keep Rust workspaces clean without reading every line: unused dependencies, visibility leaks, duplication, architecture boundaries, complexity, and mutation testing."
readmeQualityOk: true
url: "https://github.com/fallow-rs/cargo-fallow"
homepage: "https://crates.io/crates/cargo-fallow"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["cargo", "cargo-subcommand", "code-quality", "dead-code", "github-action", "mutation-testing", "rust", "static-analysis"]
stars: 8
forks: 1
openIssues: 7
closedIssues: 66
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-01T09:34:54Z"
lastCommitAt: "2026-12-29T22:50:50Z"
lastReleaseAt: "2026-12-25T05:39:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 64
maintainers: ["BartWaardenburg", "arvidtorbjoernsen"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2c7cdbbd58efbd94e6685bda863fadee2034f479218923b5be4d9d6bf8f5a19/fallow-rs/cargo-fallow"
fundingLinks: ["GITHUB:https://github.com/fallow-rs", "THANKS_DEV:https://thanks.dev/u/gh/fallow-rs"]
---

cargo-fallow finds unused dependencies, <code>pub</code> items that only their own crate uses, duplicated code, complex functions and boundary violations.<br>
  Its mutation tests show the code changes that your tests do not detect.

---

Run it in the root of any Cargo workspace:

```bash
cargo fallow
```

`cargo fallow` is the Rust version of [fallow](https://github.com/fallow-rs/fallow).
It reads `cargo metadata`, parses your source with `ra_ap_syntax` (the parser
of rust-analyzer), and builds a module graph of the workspace. The static
checks work from this graph and the syntax tree, so you do not have to
compile the workspace first.

> **Important**
>
> cargo-fallow is at version 0.x. The JSON output can change in a minor
> release. The [CHANGELOG](https://github.com/fallow-rs/cargo-fallow/blob/HEAD/CHANGELOG.md) lists each change.
