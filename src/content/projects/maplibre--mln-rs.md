---
repo: "maplibre/mln-rs"
name: "mln-rs"
description: "A Rust port of MapLibre Native"
readmeQualityOk: true
url: "https://github.com/maplibre/mln-rs"
homepage: "https://maplibre.org/mln-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 27
forks: 9
openIssues: 33
closedIssues: 103
watchers: 2
contributors: 32
recentReleases: 10
createdAt: "2026-11-03T15:06:37Z"
lastCommitAt: "2026-12-06T12:08:19Z"
lastReleaseAt: "2026-11-12T23:37:58Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 51
maintainers: ["sargunv", "CommanderStorm", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dacfde6d3d86efe81a4a0620d988b3719427baeb178caa53906f0a11bb1de788/maplibre/mln-rs"
fundingLinks: ["GITHUB:https://github.com/maplibre", "OPEN_COLLECTIVE:https://opencollective.com/maplibre"]
discussionCount: 0
---

# mln-rs

An experimental [MapLibre](https://maplibre.org) map renderer written in Rust
([demo](https://maplibre.org/mln-rs)). It implements the
[MapLibre Style Spec](https://maplibre.org/maplibre-style-spec/) across native
platforms and the browser, usable as a Rust crate or through its
[C API](https://github.com/maplibre/mln-rs/blob/HEAD/ffi/c/README.md).

## Getting Started

You need [rustup](https://rustup.rs) and [mise](https://mise.jdx.dev), which
installs the other tools and runs the dev tasks:

```sh
mise install       # the tools that .config/mise/config.toml pins
mise run desktop   # run the desktop demo app
mise run web:dev   # serve the browser demo at http://localhost:5173/
mise run test      # every test, including the render suite
```

`mise run desktop` and `mise run web:dev` default to the optimized `dev-opt`
profile with incremental compilation and debug checks. Use `--profile dev` for
unoptimized debugging or `--profile release` for shipping optimizations.

`mise tasks` lists every task.
