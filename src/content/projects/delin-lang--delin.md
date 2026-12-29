---
repo: "delin-lang/delin"
name: "delin"
description: "A line-oriented, indentation-insensitive data and configuration notation"
readmeQualityOk: true
url: "https://github.com/delin-lang/delin"
homepage: "https://delin-lang.github.io/delin/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [33, 21]
topics: ["configuration-language", "data-format", "formatter", "json", "parser", "rust"]
stars: 21
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-27T16:35:28Z"
lastCommitAt: "2026-12-29T14:36:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 31
maintainers: ["tisonkun", "shalk"]
openGraphImageUrl: "https://opengraph.githubassets.com/2684453f122dcae5df6fd8df5d2daeb8e9fec50fff1d14a9f2d4f07ed75ed07b/delin-lang/delin"
discussionCount: 0
---

# Delin (`.dln`)

**Delin** is a line- and lexical-block-delimited, indentation-insensitive static data notation for configs, schemas, and structured documents, with zero-dependency Rust, Go, Python, and JavaScript implementations, a cross-language conformance suite, TextMate highlighter, and live WebAssembly playground.

All implementations and editor packages in this repository target the **Delin 0.1.0** specification ([spec/delin.abnf](https://github.com/delin-lang/delin/blob/HEAD/spec/delin.abnf)). Package versions evolve independently while the specification stays on `0.1.0`.

## Why Delin

Configuration and structured data formats usually force an uncomfortable tradeoff between machine safety and human readability. Delin eliminates that tradeoff with four core guarantees:
