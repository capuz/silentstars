---
repo: "txjmb/jsonata-core"
name: "jsonata-core"
description: "Fast and conformant JSONata in Rust, with Python bindings (jsonatapy), a C library and a CLI. Try it in your browser: https://txjmb.github.io/jsonata-core/playground/"
readmeQualityOk: true
url: "https://github.com/txjmb/jsonata-core"
homepage: "https://txjmb.github.io/jsonata-core/playground/"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["c-abi", "json", "jsonata", "jsonata-visualizer", "python", "rust", "wasm"]
stars: 18
forks: 9
openIssues: 1
closedIssues: 101
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-01-19T13:42:54Z"
lastCommitAt: "2026-12-22T12:53:22Z"
lastReleaseAt: "2026-07-13T15:45:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 69
maintainers: ["txjmb", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/34565bb416c055f4bf21d5528fdeaf5860e778607341febbec983f70f4b01f1e/txjmb/jsonata-core"
---

# jsonata-core

Query and transform JSON with [JSONata](https://docs.jsonata.org/) in Rust, Python,
the terminal or a C application. The Rust engine runs without a JavaScript runtime.

| Interface | Installation | Guide |
| --- | --- | --- |
| Browser | [Open the playground](https://txjmb.github.io/jsonata-core/playground/) | Try `$sum([2, 3])` and select **Explain** |
| [Python](#python-quick-start) | `pip install jsonatapy` | [Python API](https://github.com/txjmb/jsonata-core/blob/main/docs/api.md) |
| [Rust](#rust-quick-start) | `cargo add jsonata-core` | [Rust API](https://docs.rs/jsonata-core) |
| [Command line](#command-line-quick-start) | `pip install jsonatapy` or `cargo install jsonata-core --features cli` | [CLI flags and exit codes](https://github.com/txjmb/jsonata-core/blob/main/docs/cli.md) |
| [C and C++](#c-api) | `cargo build --release --features capi` from a checkout | [C API](https://github.com/txjmb/jsonata-core/blob/main/bindings/c/README.md) |

## Python quick start

For one query, use `jsonatapy.evaluate`. Compile the expression once to reuse it
across documents. If the input stays the same, `JsonataData` lets you reuse
the converted data too.
