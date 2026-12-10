---
repo: "markup-carve/carve-rs"
name: "carve-rs"
description: "Rust implementation of Carve - a lightweight markup language for documents and the web: parser, HTML renderer, and carve CLI."
readmeQualityOk: true
url: "https://github.com/markup-carve/carve-rs"
homepage: "https://markup-carve.github.io/carve/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["carve", "djot", "html", "markup", "markup-language", "parser", "rust"]
stars: 7
forks: 3
openIssues: 33
closedIssues: 1937
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-05-13T21:15:38Z"
lastCommitAt: "2026-12-10T18:02:21Z"
lastReleaseAt: "2026-10-14T15:05:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 100
undervaluedScore: 74
maintainers: ["dereuromark", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01cffb1aa049645b295054020a4578cf09a121b05549e3fa6597232f2b7ca09/markup-carve/carve-rs"
---

# carve-rs

carve-rs is the Rust parser, renderer, and tooling for the [Carve markup language](https://markup-carve.github.io/carve/). It provides the `carve-lang` crate and the `carve` command for Rust developers and command-line users.

## Install

```sh
cargo add carve-lang
```

Rust 1.89 or newer is required. The crate is imported as `carve`. Its `fs` feature is enabled by default and is required for the command and file includes. Disable default features for hosts that supply their own include resolver.

## Usage

```rust
use carve::api::{self, Options};

fn main() -> Result<(), api::Error> {
    let opts = Options::default();
    let html = api::render("Hello *world*", &opts)?;
    println!("{html}");

    let tree = api::parse("# Title", &opts)?;
    println!("{}", api::encode_tree(&tree));
    Ok(())
}
```

## Documentation

- [Carve documentation](https://markup-carve.github.io/carve/)
- [Rust API reference](https://docs.rs/carve-lang)
- [Rust engine reference](https://github.com/markup-carve/carve-rs/blob/HEAD/docs/rust-engine-reference.md)
- [Migration from 0.1](https://github.com/markup-carve/carve-rs/blob/HEAD/docs/migrating-from-0.1.md)
