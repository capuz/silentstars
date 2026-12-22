---
repo: "rust-codegen-group/sigil-stitch"
name: "sigil-stitch"
description: "Type-safe, import-aware, width-aware code generation across multiple languages"
readmeQualityOk: true
url: "https://github.com/rust-codegen-group/sigil-stitch"
homepage: "https://rust-codegen-group.github.io/sigil-stitch/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["code-generation", "codegen", "multi-language", "rust"]
stars: 197
forks: 0
openIssues: 1
closedIssues: 48
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-13T06:08:43Z"
lastCommitAt: "2026-12-22T10:37:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 32
maintainers: ["adamcavendish"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7030516b01899eea1776697e002ab26e4f8a4564493e57b50787e4e139ba43b/rust-codegen-group/sigil-stitch"
---

# sigil-stitch

Type-safe, import-aware, width-aware code generation for multiple languages.

sigil-stitch is a structured, language-aware code generation toolkit for Rust. Build source
with composable `CodeBlock`s, declaration specs, or the `sigil_quote!` macro. Semantic types,
functions, properties, enums, closed sums, annotations, and imports stay structured until a
selected language adapter validates the intent and lowers it to target syntax. File and project
rendering then rewrites and validates the prepared source tree, resolves import aliases and
naming conflicts, and applies Wadler-Lindig layout for width-aware output across the supported
languages.

## Quick Start

```bash
cargo add sigil-stitch
```

sigil-stitch uses Rust edition 2024 and requires Rust 1.88.0 or newer. Cargo
installs the macros and other dependencies automatically. No feature flags are needed.
