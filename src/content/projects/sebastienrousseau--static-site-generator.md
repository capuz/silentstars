---
repo: "sebastienrousseau/static-site-generator"
name: "static-site-generator"
description: "A secure-by-default static site generator built in Rust. WCAG 2.2 AA validation, CSP/SRI hardening, native JS/CSS minification, automated CycloneDX SBOM, local LLM content pipeline, WebAssembly target, interactive islands, streaming compilation for 100K+ pages, 28-locale i18n, and one-command deployment."
readmeQualityOk: true
url: "https://github.com/sebastienrousseau/static-site-generator"
homepage: "https://docs.static-site-generator.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["accessibility", "cli", "deployment", "full-text-search", "i18n", "image-optimization", "localization", "markdown", "plugin-system", "rust"]
stars: 61
forks: 8
openIssues: 0
closedIssues: 178
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2023-03-14T08:46:48Z"
lastCommitAt: "2026-12-04T19:54:59Z"
lastReleaseAt: "2023-10-04T13:29:28Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 98
undervaluedScore: 55
maintainers: ["sebastienrousseau", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/613774615/4761d99a-6d56-4b1a-bfa2-a7258738bbb1"
fundingLinks: ["GITHUB:https://github.com/sebastienrousseau", "CUSTOM:https://paypal.me/wwdseb"]
---

---

## Contents

**Getting started**

- [Install](#install) — Cargo, Homebrew, apt, AUR, container, one-liner, `make install`
- [Quick Start](#quick-start) — scaffold, build and serve a site in five commands

**Reference**

- [Overview](#overview) — what SSG compiles, and from what
- [Why this approach?](#why-this-approach) — design rationale, and what it costs
- [Architecture](#architecture) — the build pipeline, stage by stage
- [Benchmarks](#benchmarks) — headline figures; methodology and the [latest nightly run](https://github.com/sebastienrousseau/static-site-generator/blob/HEAD/BENCHMARKS.md#latest-nightly-run) in [`BENCHMARKS.md`](https://github.com/sebastienrousseau/static-site-generator/blob/HEAD/BENCHMARKS.md)
- [Features](#features) — capability matrix
- [The CLI](#the-cli) — subcommands, build flags, legacy form
- [Library Usage](#library-usage) — plugins, schemas, the AI pipeline
- [Examples](#examples) — eight runnable examples and the edge adapters
- [Themes](#themes) — build on a published theme by name

**Operational**
