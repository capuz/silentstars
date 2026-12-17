---
repo: "theiskaa/markdown2pdf"
name: "markdown2pdf"
description: "A markdown to pdf transpiler in pure Rust"
readmeQualityOk: true
url: "https://github.com/theiskaa/markdown2pdf"
homepage: "https://crates.io/crates/markdown2pdf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["md", "pdf", "markdown", "markdown-to-pdf", "markdown2pdf"]
stars: 248
forks: 19
openIssues: 0
closedIssues: 56
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2023-10-02T17:33:10Z"
lastCommitAt: "2026-12-17T11:26:57Z"
lastReleaseAt: "2025-11-19T14:41:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 37
maintainers: ["theiskaa", "sladage", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad09102aa8da60a9d243edaa61134d0e2b1c77e128771e6ff4ce688a2629e120/theiskaa/markdown2pdf"
---

markdown2pdf converts Markdown to PDF through a fully in-tree pipeline: a CommonMark/GFM lexer, a TOML-driven style resolver, and a layout engine built directly on `printpdf`. There is no intermediate HTML and no third-party document engine.

It ships as both a binary and a library. The binary converts from a file, URL, or string on the command line; the library exposes programmatic generation with full control over styling and fonts. Configuration is loaded at runtime or embedded at compile time for containerized deployments.

The lexer targets CommonMark 0.31.2 plus GFM and note-tool extensions such as WikiLinks, `==highlight==`, and LaTeX math, and passes 649 of the 652 CommonMark spec examples. The exceptions are deliberate: WikiLink syntax reclaims `[[…]]`, which CommonMark treats as nested brackets. Conformance is held in place by the full CommonMark spec runner, alongside the lexer-unit, stress, and adversarial renderer suites.

The renderer covers most of what a document actually needs:
